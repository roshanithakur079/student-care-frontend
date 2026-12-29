// src/core/predictive-prefetch/globalPreFetchManager.js
import { PrefetchConfig } from './config';

const fetchedUrls = new Set();

export const GlobalPreFetchManager = {
  async preFetchResource(targetUrl, priority = 'low') {
    if (!targetUrl || fetchedUrls.has(targetUrl)) return;

    try {
      const parsedUrl = new URL(targetUrl, window.location.origin);

      // 1. Security & Origin Check: Sirf apni website (Internal Links) ke liye allow karein
      if (parsedUrl.origin !== window.location.origin) {
        return; // External links ko pre-fetch mat karo (CORS & Bandwidth bachane ke liye)
      }

      // 2. Network & Data Saver Check (2G/Slow connection par rok dein)
      if (typeof navigator !== 'undefined' && 'connection' in navigator) {
        const { saveData, effectiveType } = navigator.connection;
        if (saveData || ['2g', 'slow-2g'].includes(effectiveType)) {
          return; 
        }
      }

      fetchedUrls.add(targetUrl);

      // 3. Cache API check for instant 0ms delivery
      if (typeof window !== 'undefined' && 'caches' in window) {
        const cache = await caches.open(PrefetchConfig.cacheName);
        const match = await cache.match(parsedUrl.href);
        if (match) return;
      }

      // 4. Dynamic Link Prefetch Injection
      const link = document.createElement('link');
      link.rel = 'prefetch';
      link.href = parsedUrl.href;
      link.as = priority === 'high' ? 'fetch' : 'document';
      
      link.onload = () => console.info(`[Production Pre-Fetch 🚀] Optimized & Loaded: ${parsedUrl.href}`);
      link.onerror = () => fetchedUrls.delete(parsedUrl.href);

      document.head.appendChild(link);
    } catch (err) {
      console.error("[Pre-Fetch Error]", err);
    }
  }
};