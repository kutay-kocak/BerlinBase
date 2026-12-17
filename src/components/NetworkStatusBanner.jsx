import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi, AlertTriangle, X } from 'lucide-react';

function isSlowConnection() {
  try {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return false;
    return conn.saveData === true || conn.effectiveType === '2g' || conn.effectiveType === 'slow-2g';
  } catch {
    return false;
  }
}

export default function NetworkStatusBanner() {
  const [isOffline, setIsOffline] = useState(() => (typeof navigator !== 'undefined' ? !navigator.onLine : false));
  const [isSlow, setIsSlow] = useState(() => isSlowConnection());
  const [reconnectedToast, setReconnectedToast] = useState(false);
  const [dismissedSlow, setDismissedSlow] = useState(false);

  useEffect(() => {
    let toastTimer;

    const handleOffline = () => {
      setIsOffline(true);
      setReconnectedToast(false);
    };

    const handleOnline = () => {
      setIsOffline(false);
      setIsSlow(isSlowConnection());
      setReconnectedToast(true);
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => setReconnectedToast(false), 3200);
    };

    const handleConnectionChange = () => {
      setIsSlow(isSlowConnection());
    };

    window.addEventListener('offline', handleOffline);
    window.addEventListener('online', handleOnline);

    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn && typeof conn.addEventListener === 'function') {
      conn.addEventListener('change', handleConnectionChange);
    }

    return () => {
      clearTimeout(toastTimer);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('online', handleOnline);
      if (conn && typeof conn.removeEventListener === 'function') {
        conn.removeEventListener('change', handleConnectionChange);
      }
    };
  }, []);

  if (isOffline) {
    return (
      <div
        role="status"
        aria-live="assertive"
        className="w-full bg-[#E30613] text-white px-4 py-2 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 z-[60] relative shadow-md"
      >
        <WifiOff className="w-4 h-4 flex-shrink-0" />
        <span>
          Offline mode — cached CityBase guides &amp; calculators stay usable. Live map tiles need internet.
        </span>
      </div>
    );
  }

  if (reconnectedToast) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="w-full bg-emerald-600 text-white px-4 py-2 text-xs sm:text-sm font-bold flex items-center justify-center gap-2 z-[60] relative shadow-md"
      >
        <Wifi className="w-4 h-4 flex-shrink-0" />
        <span>Back online — live maps &amp; city voting restored.</span>
      </div>
    );
  }

  if (isSlow && !dismissedSlow) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="w-full bg-amber-500/95 text-[#0B0C12] px-4 py-2 text-xs font-extrabold flex items-center justify-center gap-2 z-[60] relative shadow-md"
      >
        <AlertTriangle className="w-4 h-4 flex-shrink-0" />
        <span>Slow mobile connection detected — map tiles and video may load gradually.</span>
        <button
          type="button"
          onClick={() => setDismissedSlow(true)}
          className="ml-2 p-1 rounded-md hover:bg-black/10 transition-colors cursor-pointer"
          aria-label="Dismiss slow connection warning"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return null;
}
