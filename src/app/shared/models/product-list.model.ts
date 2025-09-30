import { Product } from './product.model';

export interface ProductListResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}
