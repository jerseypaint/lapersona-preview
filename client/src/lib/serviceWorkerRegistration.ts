// Service Worker Registration and Management

interface Config {
  onSuccess?: (registration: ServiceWorkerRegistration) => void;
  onUpdate?: (registration: ServiceWorkerRegistration) => void;
  onError?: (error: Error) => void;
}

const isLocalhost = Boolean(
  window.location.hostname === 'localhost' ||
  window.location.hostname === '[::1]' ||
  window.location.hostname.match(
    /^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/
  )
);

export function register(config?: Config) {
  if (!('serviceWorker' in navigator)) {
    console.log('Service Workers not supported');
    return;
  }

  if (process.env.NODE_ENV === 'production' || isLocalhost) {
    // Register service worker after window load for better performance
    window.addEventListener('load', () => {
      const swUrl = '/service-worker.js';
      
      if (isLocalhost) {
        checkValidServiceWorker(swUrl, config);
        navigator.serviceWorker.ready.then(() => {
          console.log(
            'This web app is being served cache-first by a service worker.'
          );
        });
      } else {
        registerValidSW(swUrl, config);
      }
    });
  }
}

function registerValidSW(swUrl: string, config?: Config) {
  navigator.serviceWorker
    .register(swUrl, {
      scope: '/',
      updateViaCache: 'none'
    })
    .then((registration) => {
      // Check for updates periodically
      setInterval(() => {
        registration.update();
      }, 60 * 60 * 1000); // Check every hour

      registration.onupdatefound = () => {
        const installingWorker = registration.installing;
        if (installingWorker == null) {
          return;
        }

        installingWorker.onstatechange = () => {
          if (installingWorker.state === 'installed') {
            if (navigator.serviceWorker.controller) {
              // New update available
              console.log('New content available; please refresh.');
              
              // Show update notification to user
              showUpdateNotification(registration);
              
              if (config && config.onUpdate) {
                config.onUpdate(registration);
              }
            } else {
              // Content cached for offline use
              console.log('Content cached for offline use.');
              
              if (config && config.onSuccess) {
                config.onSuccess(registration);
              }
            }
          }
        };
      };
    })
    .catch((error) => {
      console.error('Error during service worker registration:', error);
      if (config && config.onError) {
        config.onError(error);
      }
    });
}

function checkValidServiceWorker(swUrl: string, config?: Config) {
  // Check if the service worker can be found
  fetch(swUrl, {
    headers: { 'Service-Worker': 'script' },
  })
    .then((response) => {
      const contentType = response.headers.get('content-type');
      if (
        response.status === 404 ||
        (contentType != null && contentType.indexOf('javascript') === -1)
      ) {
        // No service worker found
        navigator.serviceWorker.ready.then((registration) => {
          registration.unregister().then(() => {
            window.location.reload();
          });
        });
      } else {
        registerValidSW(swUrl, config);
      }
    })
    .catch(() => {
      console.log('No internet connection found. App running in offline mode.');
    });
}

export function unregister() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready
      .then((registration) => {
        registration.unregister();
      })
      .catch((error) => {
        console.error(error.message);
      });
  }
}

// Show update notification
function showUpdateNotification(registration: ServiceWorkerRegistration) {
  const updateBanner = document.createElement('div');
  updateBanner.className = 'sw-update-banner';
  updateBanner.innerHTML = `
    <div class="sw-update-content">
      <span>A new version is available!</span>
      <button id="sw-update-btn">Update</button>
    </div>
  `;
  
  // Add styles
  const style = document.createElement('style');
  style.textContent = `
    .sw-update-banner {
      position: fixed;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: #000;
      color: #fff;
      padding: 16px 24px;
      border-radius: 8px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
      z-index: 9999;
      animation: slideUp 0.3s ease-out;
    }
    
    .sw-update-content {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    #sw-update-btn {
      background: #fff;
      color: #000;
      border: none;
      padding: 8px 16px;
      border-radius: 4px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s;
    }
    
    #sw-update-btn:hover {
      background: #f0f0f0;
    }
    
    @keyframes slideUp {
      from {
        transform: translate(-50%, 100%);
        opacity: 0;
      }
      to {
        transform: translate(-50%, 0);
        opacity: 1;
      }
    }
  `;
  
  document.head.appendChild(style);
  document.body.appendChild(updateBanner);
  
  // Handle update button click
  document.getElementById('sw-update-btn')?.addEventListener('click', () => {
    if (registration.waiting) {
      registration.waiting.postMessage({ type: 'SKIP_WAITING' });
      window.location.reload();
    }
  });
  
  // Auto-hide after 30 seconds
  setTimeout(() => {
    updateBanner.remove();
  }, 30000);
}

// Network status detection
export class NetworkStatus {
  private isOnline: boolean;
  private callbacks: Set<(online: boolean) => void>;
  
  constructor() {
    this.isOnline = navigator.onLine;
    this.callbacks = new Set();
    this.setupListeners();
  }
  
  private setupListeners() {
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.notifyCallbacks();
      this.showStatusNotification(true);
    });
    
    window.addEventListener('offline', () => {
      this.isOnline = false;
      this.notifyCallbacks();
      this.showStatusNotification(false);
    });
  }
  
  public getStatus(): boolean {
    return this.isOnline;
  }
  
  public subscribe(callback: (online: boolean) => void) {
    this.callbacks.add(callback);
    return () => this.callbacks.delete(callback);
  }
  
  private notifyCallbacks() {
    this.callbacks.forEach(callback => callback(this.isOnline));
  }
  
  private showStatusNotification(online: boolean) {
    const notification = document.createElement('div');
    notification.className = 'network-status-notification';
    notification.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      padding: 12px 24px;
      border-radius: 8px;
      font-weight: 500;
      z-index: 10000;
      animation: fadeInOut 3s ease-out forwards;
      pointer-events: none;
    `;
    
    if (online) {
      notification.textContent = '✓ Back online';
      notification.style.background = '#4caf50';
      notification.style.color = 'white';
    } else {
      notification.textContent = '⚠ You are offline';
      notification.style.background = '#ff5252';
      notification.style.color = 'white';
    }
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInOut {
        0% { opacity: 0; transform: translate(-50%, -20px); }
        20% { opacity: 1; transform: translate(-50%, 0); }
        80% { opacity: 1; transform: translate(-50%, 0); }
        100% { opacity: 0; transform: translate(-50%, -20px); }
      }
    `;
    document.head.appendChild(style);
    document.body.appendChild(notification);
    
    setTimeout(() => notification.remove(), 3000);
  }
}

// Create singleton instance
export const networkStatus = new NetworkStatus();

// Background sync manager
export class BackgroundSyncManager {
  private pendingRequests: Map<string, any>;
  
  constructor() {
    this.pendingRequests = new Map();
    this.loadPendingRequests();
  }
  
  private loadPendingRequests() {
    const stored = localStorage.getItem('pendingRequests');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        this.pendingRequests = new Map(parsed);
      } catch (error) {
        console.error('Failed to load pending requests:', error);
      }
    }
  }
  
  private savePendingRequests() {
    const data = Array.from(this.pendingRequests.entries());
    localStorage.setItem('pendingRequests', JSON.stringify(data));
  }
  
  public async addRequest(request: Request) {
    const id = Date.now().toString();
    const serialized = {
      url: request.url,
      method: request.method,
      headers: Object.fromEntries(request.headers.entries()),
      body: await request.text()
    };
    
    this.pendingRequests.set(id, serialized);
    this.savePendingRequests();
    
    // Register sync event
    if ('serviceWorker' in navigator && 'sync' in ServiceWorkerRegistration.prototype) {
      const registration = await navigator.serviceWorker.ready;
      await registration.sync.register('sync-offline-data');
    }
    
    return id;
  }
  
  public removeRequest(id: string) {
    this.pendingRequests.delete(id);
    this.savePendingRequests();
  }
  
  public getPendingRequests() {
    return Array.from(this.pendingRequests.entries());
  }
}

export const backgroundSync = new BackgroundSyncManager();

// Install prompt manager
export class InstallPromptManager {
  private deferredPrompt: any;
  private callbacks: Set<() => void>;
  
  constructor() {
    this.deferredPrompt = null;
    this.callbacks = new Set();
    this.setupListeners();
  }
  
  private setupListeners() {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      this.deferredPrompt = e;
      this.notifyCallbacks();
    });
    
    window.addEventListener('appinstalled', () => {
      console.log('PWA installed');
      this.deferredPrompt = null;
    });
  }
  
  public canInstall(): boolean {
    return this.deferredPrompt !== null;
  }
  
  public async promptInstall() {
    if (!this.deferredPrompt) {
      return false;
    }
    
    this.deferredPrompt.prompt();
    const { outcome } = await this.deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      console.log('User accepted install prompt');
    } else {
      console.log('User dismissed install prompt');
    }
    
    this.deferredPrompt = null;
    return outcome === 'accepted';
  }
  
  public subscribe(callback: () => void) {
    this.callbacks.add(callback);
    return () => this.callbacks.delete(callback);
  }
  
  private notifyCallbacks() {
    this.callbacks.forEach(callback => callback());
  }
}

export const installPrompt = new InstallPromptManager();