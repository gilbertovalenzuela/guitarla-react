export interface Guitar {
  id: number;
  name: string;
  image: string;
  description: string;
  price: number;
}

export type CartItem = Guitar & {
  quantity: number;
};

export interface GuitarRepository {
  findAll(): Promise<Guitar[]>;
  // search(query: string): Promise<Guitar[]>;
}