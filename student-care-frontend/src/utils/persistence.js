/**
 * Persistence Manager - Auto-save logic for all modules
 */

export const PersistenceManager = {
  save(key, data) {
    try {
      const serializedData = JSON.stringify(data);
      localStorage.setItem(`sc_data_${key}`, serializedData);
    } catch (e) {
      console.error("Storage failed:", e);
    }
  },

  load(key) {
    try {
      const data = localStorage.getItem(`sc_data_${key}`);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  },

  // Clear session on logout
  clearAll() {
    Object.keys(localStorage).forEach(key => {
      if (key.startsWith('sc_data_')) localStorage.removeItem(key);
    });
  }
};