import { type CartItem } from './CartItem';

export interface CartRepository {
  save(cart: CartItem[]): void;
  load(): CartItem[];
}
