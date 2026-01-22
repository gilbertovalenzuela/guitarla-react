import { useState, useEffect, useMemo } from "react";
import { createLocalStorageCartRepository } from '../modules/cart/infrastructure/LocalStorageCartRepository';
import { type CartItem } from "../modules/cart/domain/CartItem";
import { CartService } from "../modules/cart/domain/CartService";
import { type Guitar } from "../modules/guitars/domain/Guitar";

const repository = createLocalStorageCartRepository();

export const useCart = () => {
  const [cart, setCart] = useState<CartItem[]>(() => repository.load());

  useEffect(() => {
    repository.save(cart);
  }, [cart]);

  const addToCart = (guitar: Guitar) => {
    setCart(prevCart => CartService.addItem(prevCart, guitar));
  };

  const removeFromCart = (id: Guitar['id']) => {
    setCart(prevCart => CartService.removeItem(prevCart, id));
  };

  const updateQuantity = (id: Guitar['id'], quantity: number) => {
    setCart(prevCart => CartService.updateQuantity(prevCart, id, quantity));
  };

  const cartTotal = useMemo(() => CartService.calculateTotal(cart), [cart]);

  return { cart, addToCart, removeFromCart, updateQuantity, cartTotal };
};