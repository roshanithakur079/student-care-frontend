// src/core/predictive-prefetch/cognitiveEngine.js
import { AIAdaptiveLearner } from './aiLearner';
import { PrefetchConfig } from './config';

export const CognitiveEngine = {
  analyzeCognitiveState(telemetryHistory) {
    if (!telemetryHistory || telemetryHistory.length < 5) return "NEUTRAL";

    let totalJitter = 0;
    for (let i = 1; i < telemetryHistory.length; i++) {
      const dx = telemetryHistory[i].x - telemetryHistory[i-1].x;
      const dy = telemetryHistory[i].y - telemetryHistory[i-1].y;
      totalJitter += Math.abs(dx) + Math.abs(dy);
    }

    const avgJitter = totalJitter / telemetryHistory.length;
    const lastPoint = telemetryHistory[telemetryHistory.length - 1];
    const timeSpentOnTarget = Date.now() - lastPoint.timestamp;

    // AI se dynamic threshold lena
    const dynamicLimits = AIAdaptiveLearner.getDynamicThresholds(PrefetchConfig);

    // Subconscious Buying Intent with AI feedback
    if (avgJitter < 20 && timeSpentOnTarget > (dynamicLimits.dwellTimeThreshold * 0.8)) {
      return "SUBCONSCIOUS_BUYING_INTENT";
    }

    if (avgJitter > 120) {
      return "USER_CONFUSED_EXPLORING";
    }

    return "FOCUSED_BROWSING";
  }
};