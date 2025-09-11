import { Request, Response, NextFunction } from 'express';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

interface SecurityEvent {
  timestamp: Date;
  type: 'auth_failure' | 'suspicious_activity' | 'rate_limit' | 'injection_attempt' | 'csrf_failure' | 'session_anomaly' | 'fuzzing_detected';
  severity: 'low' | 'medium' | 'high' | 'critical';
  ip: string;
  userId?: string;
  endpoint?: string;
  method?: string;
  details: any;
  userAgent?: string;
  fingerprint?: string;
}

interface ThreatIntelligence {
  ip: string;
  threatLevel: number;
  lastSeen: Date;
  attackTypes: string[];
  blocked: boolean;
}

export class SecurityMonitor {
  private static instance: SecurityMonitor;
  private events: SecurityEvent[] = [];
  private threatIntel: Map<string, ThreatIntelligence> = new Map();
  private failedAuthAttempts: Map<string, number> = new Map();
  private suspiciousIPs: Set<string> = new Set();
  private readonly maxEventsInMemory = 10000;
  private readonly logDir = path.join(process.cwd(), 'logs', 'security');
  private alertThresholds = {
    auth_failure: 5,
    rate_limit: 10,
    injection_attempt: 1,
    csrf_failure: 3,
    session_anomaly: 2,
    fuzzing_detected: 1
  };

  private constructor() {
    this.initializeLogDirectory();
    this.startAnalysisJob();
    this.startCleanupJob();
  }

  static getInstance(): SecurityMonitor {
    if (!SecurityMonitor.instance) {
      SecurityMonitor.instance = new SecurityMonitor();
    }
    return SecurityMonitor.instance;
  }

  private async initializeLogDirectory() {
    try {
      await fs.mkdir(this.logDir, { recursive: true });
    } catch (error) {
      console.error('Failed to create security log directory:', error);
    }
  }

  // Log security event
  async logEvent(event: Omit<SecurityEvent, 'timestamp' | 'fingerprint'>) {
    const fullEvent: SecurityEvent = {
      ...event,
      timestamp: new Date(),
      fingerprint: this.generateEventFingerprint(event)
    };

    // Add to in-memory store
    this.events.push(fullEvent);
    if (this.events.length > this.maxEventsInMemory) {
      this.events.shift();
    }

    // Update threat intelligence
    this.updateThreatIntel(fullEvent);

    // Check if alert needed
    this.checkAlertThreshold(fullEvent);

    // Write to file for persistence
    await this.writeEventToFile(fullEvent);

    // Real-time analysis
    this.analyzeEvent(fullEvent);
  }

  private generateEventFingerprint(event: any): string {
    const data = `${event.type}|${event.ip}|${event.endpoint}|${event.method}`;
    return crypto.createHash('sha256').update(data).digest('hex').substring(0, 16);
  }

  private updateThreatIntel(event: SecurityEvent) {
    const intel = this.threatIntel.get(event.ip) || {
      ip: event.ip,
      threatLevel: 0,
      lastSeen: new Date(),
      attackTypes: [],
      blocked: false
    };

    intel.lastSeen = new Date();
    
    // Update threat level based on event severity
    switch (event.severity) {
      case 'critical':
        intel.threatLevel += 10;
        break;
      case 'high':
        intel.threatLevel += 5;
        break;
      case 'medium':
        intel.threatLevel += 2;
        break;
      case 'low':
        intel.threatLevel += 1;
        break;
    }

    // Track attack types
    if (!intel.attackTypes.includes(event.type)) {
      intel.attackTypes.push(event.type);
    }

    // Auto-block high threat IPs
    if (intel.threatLevel >= 20) {
      intel.blocked = true;
      this.suspiciousIPs.add(event.ip);
    }

    this.threatIntel.set(event.ip, intel);
  }

  private checkAlertThreshold(event: SecurityEvent) {
    const threshold = this.alertThresholds[event.type];
    const recentEvents = this.events.filter(e => 
      e.type === event.type && 
      e.ip === event.ip &&
      e.timestamp.getTime() > Date.now() - 3600000 // Last hour
    );

    if (recentEvents.length >= threshold) {
      this.triggerAlert({
        message: `Security threshold exceeded for ${event.type}`,
        ip: event.ip,
        count: recentEvents.length,
        severity: event.severity,
        details: event.details
      });
    }
  }

  private triggerAlert(alert: any) {
    // In production, this would send to monitoring service
    console.error('SECURITY ALERT:', alert);
    
    // Log critical alerts
    if (alert.severity === 'critical' || alert.severity === 'high') {
      this.writeAlertToFile(alert);
    }
  }

  private async writeEventToFile(event: SecurityEvent) {
    try {
      const date = new Date();
      const filename = `security-${date.toISOString().split('T')[0]}.log`;
      const filepath = path.join(this.logDir, filename);
      const logEntry = JSON.stringify(event) + '\n';
      
      await fs.appendFile(filepath, logEntry, 'utf8');
    } catch (error) {
      console.error('Failed to write security event to file:', error);
    }
  }

  private async writeAlertToFile(alert: any) {
    try {
      const filename = `alerts-${new Date().toISOString().split('T')[0]}.log`;
      const filepath = path.join(this.logDir, filename);
      const alertEntry = JSON.stringify({ ...alert, timestamp: new Date() }) + '\n';
      
      await fs.appendFile(filepath, alertEntry, 'utf8');
    } catch (error) {
      console.error('Failed to write alert to file:', error);
    }
  }

  // Track failed authentication attempts
  trackAuthFailure(ip: string, userId?: string) {
    const key = userId || ip;
    const attempts = (this.failedAuthAttempts.get(key) || 0) + 1;
    this.failedAuthAttempts.set(key, attempts);

    this.logEvent({
      type: 'auth_failure',
      severity: attempts >= 5 ? 'high' : 'medium',
      ip,
      userId,
      details: { attempts }
    });

    // Auto-block after too many attempts
    if (attempts >= 10) {
      this.suspiciousIPs.add(ip);
      return true; // Should block
    }

    return false;
  }

  // Reset auth failures on successful login
  resetAuthFailures(ip: string, userId?: string) {
    const key = userId || ip;
    this.failedAuthAttempts.delete(key);
  }

  // Check if IP is suspicious
  isIPSuspicious(ip: string): boolean {
    const intel = this.threatIntel.get(ip);
    return this.suspiciousIPs.has(ip) || (intel?.blocked === true);
  }

  // Analyze patterns for anomaly detection
  private analyzeEvent(event: SecurityEvent) {
    // Pattern detection for coordinated attacks
    const recentEvents = this.events.filter(e => 
      e.timestamp.getTime() > Date.now() - 60000 // Last minute
    );

    // Detect rapid-fire attacks
    const sameIPEvents = recentEvents.filter(e => e.ip === event.ip);
    if (sameIPEvents.length > 20) {
      this.logEvent({
        type: 'suspicious_activity',
        severity: 'high',
        ip: event.ip,
        details: { 
          pattern: 'rapid_fire_attack',
          eventCount: sameIPEvents.length 
        }
      });
    }

    // Detect distributed attacks
    const uniqueIPs = new Set(recentEvents.map(e => e.ip));
    const sameEndpointEvents = recentEvents.filter(e => 
      e.endpoint === event.endpoint && e.type === event.type
    );
    
    if (uniqueIPs.size > 10 && sameEndpointEvents.length > 20) {
      this.logEvent({
        type: 'suspicious_activity',
        severity: 'critical',
        ip: event.ip,
        endpoint: event.endpoint,
        details: { 
          pattern: 'distributed_attack',
          uniqueIPs: uniqueIPs.size,
          totalEvents: sameEndpointEvents.length
        }
      });
    }
  }

  // Middleware for monitoring requests
  monitoringMiddleware() {
    return (req: Request, res: Response, next: NextFunction) => {
      const startTime = Date.now();
      const ip = req.ip || req.connection.remoteAddress || 'unknown';

      // Check if IP is blocked
      if (this.isIPSuspicious(ip)) {
        this.logEvent({
          type: 'suspicious_activity',
          severity: 'high',
          ip,
          endpoint: req.path,
          method: req.method,
          details: { blocked: true }
        });
        
        return res.status(403).json({ 
          message: 'Access denied due to suspicious activity' 
        });
      }

      // Monitor response
      const originalSend = res.send;
      res.send = function(data) {
        res.send = originalSend;
        
        const responseTime = Date.now() - startTime;
        
        // Log slow responses (potential DoS)
        if (responseTime > 5000) {
          securityMonitor.logEvent({
            type: 'suspicious_activity',
            severity: 'low',
            ip,
            endpoint: req.path,
            method: req.method,
            details: { 
              responseTime,
              pattern: 'slow_response'
            }
          });
        }

        // Log failed requests
        if (res.statusCode >= 400) {
          const severity = res.statusCode >= 500 ? 'medium' : 'low';
          if (res.statusCode === 401 || res.statusCode === 403) {
            securityMonitor.trackAuthFailure(ip);
          }
        }

        return originalSend.call(this, data);
      };

      next();
    };
  }

  // Validate security headers
  validateHeaders(res: Response): boolean {
    const requiredHeaders = {
      'x-content-type-options': 'nosniff',
      'x-frame-options': ['DENY', 'SAMEORIGIN'],
      'x-xss-protection': '1; mode=block',
      'strict-transport-security': /max-age=\d+/,
      'content-security-policy': /.+/
    };

    for (const [header, expectedValue] of Object.entries(requiredHeaders)) {
      const value = res.getHeader(header);
      if (!value) {
        console.warn(`Missing security header: ${header}`);
        return false;
      }

      if (typeof expectedValue === 'string' && value !== expectedValue) {
        console.warn(`Invalid ${header} value: ${value}`);
        return false;
      }

      if (Array.isArray(expectedValue) && !expectedValue.includes(value)) {
        console.warn(`Invalid ${header} value: ${value}`);
        return false;
      }

      if (expectedValue instanceof RegExp && !expectedValue.test(String(value))) {
        console.warn(`Invalid ${header} value: ${value}`);
        return false;
      }
    }

    return true;
  }

  // Get security metrics
  getMetrics() {
    const now = Date.now();
    const lastHour = this.events.filter(e => 
      e.timestamp.getTime() > now - 3600000
    );

    const metrics = {
      totalEvents: this.events.length,
      lastHourEvents: lastHour.length,
      suspiciousIPs: this.suspiciousIPs.size,
      blockedIPs: Array.from(this.threatIntel.values()).filter(i => i.blocked).length,
      failedAuthAttempts: this.failedAuthAttempts.size,
      eventsByType: {} as Record<string, number>,
      eventsBySeverity: {} as Record<string, number>,
      topThreats: [] as any[]
    };

    // Count events by type
    for (const event of lastHour) {
      metrics.eventsByType[event.type] = (metrics.eventsByType[event.type] || 0) + 1;
      metrics.eventsBySeverity[event.severity] = (metrics.eventsBySeverity[event.severity] || 0) + 1;
    }

    // Get top threats
    const threats = Array.from(this.threatIntel.values())
      .sort((a, b) => b.threatLevel - a.threatLevel)
      .slice(0, 10);
    
    metrics.topThreats = threats.map(t => ({
      ip: t.ip,
      threatLevel: t.threatLevel,
      attackTypes: t.attackTypes,
      blocked: t.blocked
    }));

    return metrics;
  }

  // Periodic analysis job
  private startAnalysisJob() {
    setInterval(() => {
      this.performSecurityAnalysis();
    }, 300000); // Every 5 minutes
  }

  private performSecurityAnalysis() {
    const metrics = this.getMetrics();
    
    // Check for unusual patterns
    if (metrics.lastHourEvents > 1000) {
      this.triggerAlert({
        message: 'Unusually high security event volume',
        severity: 'high',
        metrics
      });
    }

    if (metrics.failedAuthAttempts > 100) {
      this.triggerAlert({
        message: 'High number of failed authentication attempts',
        severity: 'critical',
        metrics
      });
    }

    // Log periodic metrics
    this.writeMetricsToFile(metrics);
  }

  private async writeMetricsToFile(metrics: any) {
    try {
      const filename = `metrics-${new Date().toISOString().split('T')[0]}.log`;
      const filepath = path.join(this.logDir, filename);
      const metricsEntry = JSON.stringify({ 
        ...metrics, 
        timestamp: new Date() 
      }) + '\n';
      
      await fs.appendFile(filepath, metricsEntry, 'utf8');
    } catch (error) {
      console.error('Failed to write metrics to file:', error);
    }
  }

  // Cleanup old data
  private startCleanupJob() {
    setInterval(() => {
      const cutoff = Date.now() - 86400000; // 24 hours
      
      // Clean up old events
      this.events = this.events.filter(e => 
        e.timestamp.getTime() > cutoff
      );

      // Clean up old threat intel
      this.threatIntel.forEach((intel, ip) => {
        if (intel.lastSeen.getTime() < cutoff && !intel.blocked) {
          this.threatIntel.delete(ip);
        }
      });

      // Reset auth failures older than 1 hour
      const authCutoff = Date.now() - 3600000;
      this.failedAuthAttempts.forEach((attempts, key) => {
        // This is simplified - in production, track timestamps
        this.failedAuthAttempts.delete(key);
      });
    }, 3600000); // Every hour
  }
}

export const securityMonitor = SecurityMonitor.getInstance();