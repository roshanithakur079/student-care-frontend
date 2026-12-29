import { create } from 'zustand';

export const useAppStore = create((set) => ({
  cart: [],
  toastMessage: null,
  
  showToast: (msg) => {
    set({ toastMessage: msg });
    setTimeout(() => {
      set({ toastMessage: null });
    }, 3000);
  },

  addToCart: (item) => set((state) => {
    const existing = state.cart.find((i) => i.id === item.id);
    if (existing) {
      return {
        cart: state.cart.map((i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i)
      };
    }
    return { cart: [...state.cart, { ...item, qty: 1 }] };
  }),

  removeFromCart: (id) => set((state) => ({
    cart: state.cart.filter((i) => i.id !== id)
  })),

  clearCart: () => set({ cart: [] }),
}));