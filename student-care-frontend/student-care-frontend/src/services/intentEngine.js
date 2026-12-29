// src/services/intentEngine.js

export const NeuroIntentEngine = {  
  predict: (mouseVelocity, dwellTime, scrollSpeed) => {  
    // Advanced heuristics for subconscious intent mapping  
    if (mouseVelocity > 500 && dwellTime > 2000) {  
      return "HIGH_INTENT_CONVERSION";  
    }  
    return "PASSIVE_BROWSING";  
  }  
};