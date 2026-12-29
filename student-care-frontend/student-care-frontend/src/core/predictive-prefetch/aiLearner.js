// src/core/predictive-prefetch/aiLearner.js

export const AIAdaptiveLearner = {
  userProfile: {
    avgVelocity: 600,
    aggressionScore: 1.0, // 1.0 = Normal, >1.0 = Fast User, <1.0 = Slow User
    successHits: 0,
    falsePositives: 0
  },

  // User ke actions ke hisaab se thresholds ko dynamically adjust karna
  updateLearning(currentVelocity, wasSuccessful) {
    // Moving average formula for smooth adaptation
    this.userProfile.avgVelocity = (this.userProfile.avgVelocity * 0.8) + (currentVelocity * 0.2);

    if (wasSuccessful) {
      this.userProfile.successHits++;
      // Agar user bar bar sahi jagah ja raha hai, toh AI thoda aur aggressive ho jayega
      this.userProfile.aggressionScore = Math.min(this.userProfile.aggressionScore * 1.05, 1.5);
    } else {
      this.userProfile.falsePositives++;
      // Agar false pre-fetch ho rahe hain, toh AI conservative ho jayega taaki bandwidth bache
      this.userProfile.aggressionScore = Math.max(this.userProfile.aggressionScore * 0.95, 0.7);
    }
  },

  // Dynamic Thresholds calculate karna user ke profile ke basis par
  getDynamicThresholds(baseConfig) {
    return {
      velocityThreshold: baseConfig.velocityThreshold / this.userProfile.aggressionScore,
      dwellTimeThreshold: baseConfig.dwellTimeThreshold / this.userProfile.aggressionScore
    };
  }
};