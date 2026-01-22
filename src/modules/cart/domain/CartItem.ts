import {type Guitar } from '../../guitars/domain/Guitar';

export interface CartItem extends Guitar {
  quantity: number;
}

export const MAX_ITEMS_PER_GUITAR = 5;
export const MIN_ITEMS_PER_GUITAR = 1;
