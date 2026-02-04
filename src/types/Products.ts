export interface Product {
  id: string;
  name: string;
  price: number;
  colors: string[];
  category: string;
  company: string;
  description: string;
  image: string;
  featured: boolean;
  shipping: boolean;
}

export type Products = Product[];
