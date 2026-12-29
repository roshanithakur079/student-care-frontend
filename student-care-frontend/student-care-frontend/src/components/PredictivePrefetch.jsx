// src/components/PredictiveProvider.jsx
import React, { useEffect } from 'react';
import { GlobalPreFetchManager } from '../core/predictive-prefetch/globalPreFetchManager';
import { CognitiveEngine } from '../core/predictive-prefetch/cognitiveEngine';
import { AIAdaptiveLearner } from '../core/predictive-prefetch/aiLearner';

export default function PredictiveProvider({ children }) {
  useEffect(() => {
    let telemetryBuffer = [];
    let currentHoveredLink = null;
    let lastVelocity = 600;

    const handleAdvancedTelemetry = (e) => {
      const now = Date.now();
      
      telemetryBuffer.push({
        x: e.clientX,
        y: e.clientY,
        timestamp: now
      });

      if (telemetryBuffer.length > 15) telemetryBuffer.shift();

      const cognitiveState = CognitiveEngine.analyzeCognitiveState(telemetryBuffer);

      if (cognitiveState === "SUBCONSCIOUS_BUYING_INTENT" && currentHoveredLink) {
        console.warn("[🤖 AI Neural Pre-Fetch] Self-learning trigger activated!");
        GlobalPreFetchManager.preFetchResource(currentHoveredLink, 'high');
      }
    };

    const handleMouseOver = (e) => {
      const targetAnchor = e.target.closest('a');
      if (targetAnchor && targetAnchor.href) {
        currentHoveredLink = targetAnchor.href;
      }
    };

    // 🌟 Feedback Loop: Jab user actual click karega, AI seekh jayega ki prediction successful thi!
    const handleClick = (e) => {
      const targetAnchor = e.target.closest('a');
      if (targetAnchor && targetAnchor.href === currentHoveredLink) {
        AIAdaptiveLearner.updateLearning(lastVelocity, true); // Success feedback
        console.info("[✅ AI Feedback] Prediction was accurate. AI learning updated.");
      }
    };

    const handleMouseOut = (e) => {
      if (e.target.closest('a')) {
        currentHoveredLink = null;
        telemetryBuffer = [];
      }
    };

    window.addEventListener('mousemove', handleAdvancedTelemetry, { passive: true });
    window.addEventListener('mouseover', handleMouseOver, { passive: true });
    window.addEventListener('click', handleClick, { passive: true });
    window.addEventListener('mouseout', handleMouseOut, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleAdvancedTelemetry);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return <>{children}</>;
}