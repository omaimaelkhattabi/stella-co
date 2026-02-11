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

/**
 * This type represents the results we get from `GET /api/products`
 */
export type GetProductsResponse = Product[];
