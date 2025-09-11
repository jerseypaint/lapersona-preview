import * as client from "openid-client";
import { Strategy, type VerifyFunction } from "openid-client/passport";

import passport from "passport";
import session from "express-session";
import type { Express, RequestHandler, Request, Response, NextFunction } from "express";
import memoize from "memoizee";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";
import { securityUtils } from "./utils/securityUtils";
import { securityMonitor } from "./utils/securityMonitor";
import crypto from "crypto";

if (!process.env.REPLIT_DOMAINS) {
  throw new Error("Environment variable REPLIT_DOMAINS not provided");
}

const getOidcConfig = memoize(
  async () => {
    return await client.discovery(
      new URL(process.env.ISSUER_URL ?? "https://replit.com/oidc"),
      process.env.REPL_ID!
    );
  },
  { maxAge: 3600 * 1000 }
);

// Enhanced session configuration with security
export function getSession() {
  const isDevelopment = process.env.NODE_ENV !== 'production';
  const sessionTtl = isDevelopment ? 7 * 24 * 60 * 60 * 1000 : 4 * 60 * 60 * 1000; // 1 week dev, 4 hours prod
  const sessionSecret = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
  
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: false,
    ttl: sessionTtl,
    tableName: "sessions",
    pruneSessionInterval: isDevelopment ? 24 * 60 * 60 : 60 * 60, // Prune more frequently in production
    errorLog: (error: any) => {
      console.warn('Session store warning:', error.message);
      securityMonitor.logEvent({
        type: 'session_anomaly',
        severity: 'low',
        ip: 'system',
        details: { error: error.message }
      });
    },
  });

  // Handle session store errors gracefully
  sessionStore.on('error', (error: any) => {
    console.error('Session store error:', error.message);
    securityMonitor.logEvent({
      type: 'session_anomaly',
      severity: 'medium',
      ip: 'system',
      details: { error: error.message }
    });
  });

  return session({
    name: 'fashion.sid', // Custom session name to avoid fingerprinting
    secret: [
      sessionSecret,
      // Rotate secrets for security
      crypto.createHash('sha256').update(sessionSecret + 'rotation1').digest('hex'),
      crypto.createHash('sha256').update(sessionSecret + 'rotation2').digest('hex')
    ],
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    rolling: true, // Reset expiry on activity
    proxy: true, // Trust proxy for secure cookies
    cookie: {
      httpOnly: true,
      secure: !isDevelopment, // Always secure in production
      sameSite: isDevelopment ? 'lax' : 'strict', // Strict CSRF protection in production
      maxAge: sessionTtl,
      path: '/',
      domain: undefined // Let browser handle domain
    },
    genid: (req) => {
      // Generate secure session IDs
      return crypto.randomBytes(32).toString('base64url');
    }
  });
}

// Session security middleware
export const sessionSecurityMiddleware = (req: any, res: Response, next: NextFunction) => {
  if (!req.session) {
    return next();
  }

  // Initialize session security
  if (!req.session.initialized) {
    req.session.initialized = true;
    req.session.csrfToken = securityUtils.generateCSRFToken();
    req.session.fingerprint = securityUtils.generateSessionFingerprint(req);
    req.session.createdAt = Date.now();
    req.session.lastActivity = Date.now();
    req.session.rotationCount = 0;
  }

  // Validate session fingerprint
  if (req.session.fingerprint && !securityUtils.validateSessionFingerprint(req, req.session.fingerprint)) {
    securityMonitor.logEvent({
      type: 'session_anomaly',
      severity: 'high',
      ip: req.ip || 'unknown',
      userId: req.session.userId,
      details: { reason: 'fingerprint_mismatch' }
    });
    
    // Destroy suspicious session
    req.session.destroy(() => {});
    return res.status(401).json({ message: 'Session validation failed' });
  }

  // Check session timeout
  const inactivityTimeout = process.env.NODE_ENV === 'production' ? 30 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000; // 30 min prod, 1 week dev
  if (req.session.lastActivity && (Date.now() - req.session.lastActivity > inactivityTimeout)) {
    req.session.destroy(() => {});
    return res.status(401).json({ message: 'Session expired due to inactivity' });
  }

  // Update last activity
  req.session.lastActivity = Date.now();

  // Rotate session on privilege escalation
  if (req.session.shouldRotate) {
    delete req.session.shouldRotate;
    req.session.regenerate((err) => {
      if (err) {
        console.error('Session rotation failed:', err);
      } else {
        req.session.rotationCount = (req.session.rotationCount || 0) + 1;
        req.session.csrfToken = securityUtils.generateCSRFToken();
      }
      next();
    });
  } else {
    next();
  }
};

function updateUserSession(
  user: any,
  tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers
) {
  user.claims = tokens.claims();
  user.access_token = tokens.access_token;
  user.refresh_token = tokens.refresh_token;
  user.expires_at = user.claims?.exp;
}

async function upsertUser(
  claims: any,
) {
  await storage.upsertUser({
    id: claims["sub"],
    email: claims["email"],
    firstName: claims["first_name"],
    lastName: claims["last_name"],
    profileImageUrl: claims["profile_image_url"],
  });
}

export async function setupAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());
  app.use(sessionSecurityMiddleware);
  app.use(passport.initialize());
  app.use(passport.session());

  const config = await getOidcConfig();
  
  // Account lockout tracking
  const accountLockouts = new Map<string, { attempts: number; lockedUntil: number }>();
  
  // Clean up old lockouts periodically
  setInterval(() => {
    const now = Date.now();
    accountLockouts.forEach((data, key) => {
      if (data.lockedUntil < now) {
        accountLockouts.delete(key);
      }
    });
  }, 60000); // Every minute

  const verify: VerifyFunction = async (
    tokens: client.TokenEndpointResponse & client.TokenEndpointResponseHelpers,
    verified: passport.AuthenticateCallback
  ) => {
    const user = {};
    updateUserSession(user, tokens);
    await upsertUser(tokens.claims());
    verified(null, user);
  };

  for (const domain of process.env
    .REPLIT_DOMAINS!.split(",")) {
    const strategy = new Strategy(
      {
        name: `replitauth:${domain}`,
        config,
        scope: "openid email profile offline_access",
        callbackURL: `https://${domain}/api/callback`,
      },
      verify,
    );
    passport.use(strategy);
  }

  passport.serializeUser((user: Express.User, cb) => cb(null, user));
  passport.deserializeUser((user: Express.User, cb) => cb(null, user));

  app.get("/api/login", (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress || 'unknown';
    const lockoutKey = `login:${ip}`;
    const lockout = accountLockouts.get(lockoutKey);
    
    // Check for account lockout
    if (lockout && lockout.lockedUntil > Date.now()) {
      const remainingTime = Math.ceil((lockout.lockedUntil - Date.now()) / 1000);
      securityMonitor.logEvent({
        type: 'auth_failure',
        severity: 'high',
        ip,
        details: { reason: 'account_locked', remainingTime }
      });
      return res.status(429).json({ 
        message: `Account locked. Please try again in ${remainingTime} seconds.` 
      });
    }
    
    // Generate and store state parameter for CSRF protection
    const state = crypto.randomBytes(32).toString('base64url');
    (req as any).session.oauthState = state;
    
    passport.authenticate(`replitauth:${req.hostname}`, {
      prompt: "login consent",
      scope: ["openid", "email", "profile", "offline_access"],
      state: state
    })(req, res, next);
  });

  app.get("/api/callback", (req, res, next) => {
    const ip = req.ip || req.connection.remoteAddress || 'unknown';
    const lockoutKey = `login:${ip}`;
    
    // Validate state parameter
    const state = req.query.state as string;
    const sessionState = (req as any).session?.oauthState;
    
    if (state !== sessionState) {
      securityMonitor.logEvent({
        type: 'csrf_failure',
        severity: 'critical',
        ip,
        endpoint: '/api/callback',
        method: 'GET',
        details: { reason: 'oauth_state_mismatch' }
      });
      
      // Track failed attempt
      const lockout = accountLockouts.get(lockoutKey) || { attempts: 0, lockedUntil: 0 };
      lockout.attempts++;
      
      if (lockout.attempts >= 5) {
        lockout.lockedUntil = Date.now() + (15 * 60 * 1000); // Lock for 15 minutes
        securityMonitor.trackAuthFailure(ip);
      }
      
      accountLockouts.set(lockoutKey, lockout);
      return res.status(403).json({ message: 'Invalid authentication state' });
    }
    
    // Clear state after validation
    delete (req as any).session.oauthState;
    
    passport.authenticate(`replitauth:${req.hostname}`, {
      successReturnToOrRedirect: "/",
      failureRedirect: "/api/login",
    }, (err: any, user: any, info: any) => {
      if (err || !user) {
        // Track failed authentication
        const lockout = accountLockouts.get(lockoutKey) || { attempts: 0, lockedUntil: 0 };
        lockout.attempts++;
        
        if (lockout.attempts >= 5) {
          lockout.lockedUntil = Date.now() + (15 * 60 * 1000); // Lock for 15 minutes
          securityMonitor.trackAuthFailure(ip);
        }
        
        accountLockouts.set(lockoutKey, lockout);
        return next(err || new Error('Authentication failed'));
      }
      
      // Successful authentication - reset lockout
      accountLockouts.delete(lockoutKey);
      securityMonitor.resetAuthFailures(ip, user.id);
      
      // Mark session for rotation on successful login
      (req as any).session.shouldRotate = true;
      (req as any).session.userId = user.id;
      
      req.logIn(user, (loginErr) => {
        if (loginErr) {
          return next(loginErr);
        }
        return res.redirect('/');
      });
    })(req, res, next);
  });

  app.get("/api/logout", (req, res) => {
    const userId = (req as any).session?.userId;
    const ip = req.ip || 'unknown';
    
    req.logout(() => {
      // Clear session completely
      req.session?.destroy(() => {
        // Clear session cookie
        res.clearCookie('fashion.sid', {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: process.env.NODE_ENV === 'production' ? 'strict' : 'lax'
        });
        
        // Log logout event
        securityMonitor.logEvent({
          type: 'auth_failure',
          severity: 'low',
          ip,
          userId,
          details: { action: 'logout' }
        });
        
        res.redirect(
          client.buildEndSessionUrl(config, {
            client_id: process.env.REPL_ID!,
            post_logout_redirect_uri: `${req.protocol}://${req.hostname}`,
          }).href
        );
      });
    });
  });
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  const user = req.user as any;
  const ip = req.ip || req.connection.remoteAddress || 'unknown';

  // Check if IP is suspicious
  if (securityMonitor.isIPSuspicious(ip)) {
    securityMonitor.logEvent({
      type: 'auth_failure',
      severity: 'high',
      ip,
      userId: user?.id,
      details: { reason: 'suspicious_ip' }
    });
    return res.status(403).json({ message: "Access denied" });
  }

  if (!req.isAuthenticated() || !user?.expires_at) {
    securityMonitor.trackAuthFailure(ip, user?.id);
    return res.status(401).json({ message: "Unauthorized" });
  }

  // Validate session integrity
  const session = (req as any).session;
  if (session && session.userId !== user.id) {
    securityMonitor.logEvent({
      type: 'session_anomaly',
      severity: 'critical',
      ip,
      userId: user.id,
      details: { reason: 'session_user_mismatch' }
    });
    
    req.logout(() => {});
    return res.status(401).json({ message: "Session validation failed" });
  }

  const now = Math.floor(Date.now() / 1000);
  if (now <= user.expires_at) {
    return next();
  }

  const refreshToken = user.refresh_token;
  if (!refreshToken) {
    securityMonitor.trackAuthFailure(ip, user.id);
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  try {
    const config = await getOidcConfig();
    const tokenResponse = await client.refreshTokenGrant(config, refreshToken);
    updateUserSession(user, tokenResponse);
    
    // Mark session for rotation after token refresh
    if (session) {
      session.shouldRotate = true;
    }
    
    return next();
  } catch (error) {
    securityMonitor.trackAuthFailure(ip, user.id);
    res.status(401).json({ message: "Unauthorized" });
    return;
  }
};

// Additional middleware for elevated operations
export const requireElevatedAuth: RequestHandler = async (req, res, next) => {
  const session = (req as any).session;
  const user = req.user as any;
  
  if (!user || !session) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  
  // Check if recent authentication is required
  const recentAuthWindow = 5 * 60 * 1000; // 5 minutes
  const lastAuth = session.lastElevatedAuth || 0;
  
  if (Date.now() - lastAuth > recentAuthWindow) {
    return res.status(401).json({ 
      message: "Please re-authenticate for this operation",
      requiresReauth: true 
    });
  }
  
  next();
};