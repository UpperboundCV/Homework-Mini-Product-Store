import { create } from "zustand";
import { persist } from "zustand/middleware";

const cartConfiguration = (set, get) => ({
    items: [],

    addToCart: (product) => {
        const existing = get().items.find((item) => item.id === product.id);
        if (existing) {
            get().updateQuantity(product.id, existing.quantity + 1);
        } else {
            set({ items: [...get().items, { ...product, quantity: 1 }] });
        }
    },

    removeFromCart: (productId) => {
        const existing = get().items.find((item) => item.id === productId);
        if (existing) {
            get().updateQuantity(productId, existing.quantity - 1);
        }
    },

    updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
            set({ items: get().items.filter((item) => item.id !== productId) });
        } else {
            set({
                items: get().items.map((item) =>
                    item.id === productId ? { ...item, quantity } : item
                ),
            });
        }
    },

    clearCart: () => set({ items: [] }),

    totalItems: () => get().items.reduce((sum, item) => sum + item.quantity, 0),

    totalPrice: () =>
        get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
});

export const useCartStore = create(
    persist(cartConfiguration, { name: "cart-store" })
);
