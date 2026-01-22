import { type Guitar } from '../../guitars/domain/Guitar';
import { type CartItem, MAX_ITEMS_PER_GUITAR, MIN_ITEMS_PER_GUITAR } from './CartItem';

export const CartService = {
  addItem(cart: CartItem[], item: Guitar): CartItem[] {
    const itemExists = cart.find((i) => i.id === item.id);

    if (itemExists) {
      return cart.map((i) =>
        i.id === item.id && i.quantity < MAX_ITEMS_PER_GUITAR
          ? { ...i, quantity: i.quantity + 1 }
          : i,
      );
    }

    return [...cart, { ...item, quantity: 1 }];
  },

  removeItem(cart: CartItem[], id: Guitar['id']): CartItem[] {
    return cart.filter((i) => i.id !== id);
  },

  updateQuantity(cart: CartItem[], id: Guitar['id'], quantity: number): CartItem[] {
    if (!this.validateQuantity(quantity)) return cart;

    return cart.map((i) => (i.id === id ? { ...i, quantity } : i));
  },

  calculateDiscount(total: number): number {
    let discount = 0;
    if (total > 1000) {
      discount = total * 0.1;
    }
    return discount;
  },

  calculateTotal(cart: CartItem[]): number {
    let total = 0;
    cart.forEach((item) => {
      total += item.quantity * item.price;
    });
    return total - this.calculateDiscount(total);
  },

  validateQuantity(quantity: number): boolean {
    return quantity >= MIN_ITEMS_PER_GUITAR && quantity <= MAX_ITEMS_PER_GUITAR;
  }
};
