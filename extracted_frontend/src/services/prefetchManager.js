// src/services/prefetchManager.js
export const triggerPreFetch = async (targetUrl) => {
  if ('connection' in navigator && navigator.connection.saveData) {
    return; // Agar user ka data saver on hai toh pre-fetch mat karo
  }

  // Background mein link/data pre-fetch karna
  const link = document.createElement('link');
  link.rel = 'prefetch';
  link.href = targetUrl;
  document.head.appendChild(link);
  console.log("Pre-fetched data for:", targetUrl);
};