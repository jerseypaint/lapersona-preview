import { useState, useEffect } from 'react';
import { X, Download, Smartphone, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { installPrompt } from '@/lib/serviceWorkerRegistration';

export function PWAInstallPrompt() {
  const [showPrompt, setShowPrompt] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
      return;
    }

    // Subscribe to install prompt availability
    const unsubscribe = installPrompt.subscribe(() => {
      if (installPrompt.canInstall()) {
        // Show prompt after 30 seconds or 3 page views
        const viewCount = parseInt(localStorage.getItem('pageViews') || '0') + 1;
        localStorage.setItem('pageViews', viewCount.toString());
        
        if (viewCount >= 3) {
          setTimeout(() => setShowPrompt(true), 30000);
        }
      }
    });

    return unsubscribe;
  }, []);

  const handleInstall = async () => {
    setIsInstalling(true);
    const accepted = await installPrompt.promptInstall();
    
    if (accepted) {
      setIsInstalled(true);
      setTimeout(() => setShowPrompt(false), 2000);
    } else {
      setShowPrompt(false);
    }
    
    setIsInstalling(false);
  };

  const handleDismiss = () => {
    setShowPrompt(false);
    // Don't show again for 7 days
    localStorage.setItem('installPromptDismissed', Date.now().toString());
  };

  if (!showPrompt || isInstalled) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 bg-white border border-gray-200 rounded-lg shadow-2xl p-6 z-50 animate-in slide-in-from-bottom-5">
      <button
        onClick={handleDismiss}
        className="absolute top-2 right-2 p-1 hover:bg-gray-100 rounded-full transition-colors"
        aria-label="Dismiss"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 bg-black rounded-lg flex items-center justify-center">
          <Smartphone className="w-6 h-6 text-white" />
        </div>

        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 mb-1">
            Install Persona App
          </h3>
          <p className="text-sm text-gray-600 mb-4">
            Get quick access, work offline, and enjoy a native app experience
          </p>

          <div className="flex gap-2">
            <Button
              onClick={handleInstall}
              disabled={isInstalling}
              className="flex-1"
              size="sm"
            >
              {isInstalling ? (
                <>
                  <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-2" />
                  Installing...
                </>
              ) : isInstalled ? (
                <>
                  <Check className="w-4 h-4 mr-2" />
                  Installed!
                </>
              ) : (
                <>
                  <Download className="w-4 h-4 mr-2" />
                  Install
                </>
              )}
            </Button>
            
            <Button
              onClick={handleDismiss}
              variant="outline"
              size="sm"
              className="flex-1"
            >
              Not Now
            </Button>
          </div>
        </div>
      </div>

      {/* Benefits list */}
      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Check className="w-3 h-3 text-green-500" />
          <span>Works offline</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
          <Check className="w-3 h-3 text-green-500" />
          <span>Fast & responsive</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
          <Check className="w-3 h-3 text-green-500" />
          <span>Home screen access</span>
        </div>
      </div>
    </div>
  );
}