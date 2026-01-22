import { type CartItem } from '../domain/CartItem';
import { type CartRepository } from '../domain/CartRepository';

const CART_STORAGE_KEY = 'guitar_la_cart';

export const createLocalStorageCartRepository = (): CartRepository => ({
  save(cart: CartItem[]): void {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  },

  load(): CartItem[] {
    const storedCart = localStorage.getItem(CART_STORAGE_KEY);
    if (!storedCart) return [];

    try {
      return JSON.parse(storedCart) as CartItem[];
    } catch (error) {
      console.error('Error parsing cart from localStorage', error);
      return [];
    }
  },
});
