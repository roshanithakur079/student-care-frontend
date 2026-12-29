// src/core/predictive-prefetch/globalIntentEngine.js
import { PrefetchConfig } from './config';

export const GlobalIntentEngine = {
  predictIntent(telemetryData) {
    const { mouseVelocity, dwellTime, scrollSpeed, deviceMemory } = telemetryData;

    // Check for low-end devices to save performance
    if (deviceMemory && deviceMemory < 4) {
      return "CONSERVATIVE_BROWSING"; 
    }

    if (mouseVelocity > PrefetchConfig.velocityThreshold && dwellTime > PrefetchConfig.dwellTimeThreshold) {
      return "HIGH_INTENT_CONVERSION";
    }

    if (scrollSpeed > PrefetchConfig.scrollSpeedThreshold) {
      return "ACTIVE_DISCOVERY";
    }

    return "PASSIVE_BROWSING";
  }
};