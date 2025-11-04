import apiClient from '@/api/client.ts';
import type { Product, ProductApi } from '@/api/products/types.ts';
import { toProduct } from '@/api/products/entites.ts';

const getProducts = async (): Promise<Product[]> => {
  const { data } = await apiClient.get<ProductApi[]>('/products');

  return data.map(toProduct);
};

export { getProducts };
