import { useState, useEffect } from 'react';
import { WifiOff, Wifi } from 'lucide-react';
import { networkStatus } from '@/lib/serviceWorkerRegistration';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true);
  const [showStatus, setShowStatus] = useState(false);

  useEffect(() => {
    // Get initial status
    setIsOnline(networkStatus.getStatus());

    // Subscribe to status changes
    const unsubscribe = networkStatus.subscribe((online) => {
      setIsOnline(online);
      setShowStatus(true);
      
      // Hide status after 3 seconds
      setTimeout(() => setShowStatus(false), 3000);
    });

    return unsubscribe;
  }, []);

  // Always show offline indicator
  if (!isOnline) {
    return (
      <div className="fixed bottom-4 left-4 bg-gray-900 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-in slide-in-from-bottom-5">
        <WifiOff className="w-4 h-4" />
        <span className="text-sm font-medium">You're offline</span>
      </div>
    );
  }

  // Show online status temporarily after reconnection
  if (showStatus && isOnline) {
    return (
      <div className="fixed bottom-4 left-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 z-50 animate-in slide-in-from-bottom-5">
        <Wifi className="w-4 h-4" />
        <span className="text-sm font-medium">Back online</span>
      </div>
    );
  }

  return null;
}