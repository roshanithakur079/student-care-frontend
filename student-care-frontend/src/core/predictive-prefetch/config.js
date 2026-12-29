// src/core/predictive-prefetch/config.js

export const PrefetchConfig = {
  velocityThreshold: 600,       // Mouse speed limit (pixels/sec)
  dwellTimeThreshold: 1200,     // Dwell / thinking time limit (ms)
  scrollSpeedThreshold: 300,    // Scroll speed limit
  cacheName: 'global-predictive-cache-v1', // Cache storage name for 0ms delivery
  throttleMs: 100               // Event listener performance throttling delay
};