// src/hooks/useGlobalPredictiveFetch.js
import { useEffect, useRef } from 'react';
import { GlobalIntentEngine } from '../core/predictive-prefetch/globalIntentEngine';
import { GlobalPreFetchManager } from '../core/predictive-prefetch/globalPreFetchManager';

export const useGlobalPredictiveFetch = (targetRouteUrl) => {
  const lastPos = useRef({ x: 0, y: 0, time: Date.now() });
  const dwellTimer = useRef(Date.now());

  useEffect(() => {
    let throttleTimeout = null;

    const handleGlobalTelemetry = (e) => {
      if (throttleTimeout) return;

      throttleTimeout = setTimeout(() => {
        const now = Date.now();
        const timeDiff = now - lastPos.current.time;
        
        if (timeDiff === 0) return;

        const distance = Math.hypot(e.clientX - lastPos.current.x, e.clientY - lastPos.current.y);
        const velocity = (distance / timeDiff) * 1000; // pixels per second
        const dwellTime = now - dwellTimer.current;
        const scrollSpeed = Math.abs(window.scrollY - (lastPos.current.scrollY || 0));

        // Intent check karna
        const intentState = GlobalIntentEngine.predictIntent({
          mouseVelocity: velocity,
          dwellTime,
          scrollSpeed,
          deviceMemory: navigator.deviceMemory || 8
        });

        // Agar high intent mila, toh background mein pre-fetch start kar do
        if (intentState === "HIGH_INTENT_CONVERSION" && targetRouteUrl) {
          GlobalPreFetchManager.preFetchResource(targetRouteUrl, 'high');
        }

        lastPos.current = { x: e.clientX, y: e.clientY, time: now, scrollY: window.scrollY };
        throttleTimeout = null;
      }, 100);
    };

    window.addEventListener('mousemove', handleGlobalTelemetry, { passive: true });
    window.addEventListener('scroll', handleGlobalTelemetry, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleGlobalTelemetry);
      window.removeEventListener('scroll', handleGlobalTelemetry);
      if (throttleTimeout) clearTimeout(throttleTimeout);
    };
  }, [targetRouteUrl]);
};