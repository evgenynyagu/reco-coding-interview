import type { Product, ProductApi } from '@/api/products/types.ts';

const toProduct = (product: ProductApi): Product => ({
  id: product.id,
  title: product.title,
  description: product.description,
  categoryName: product.category.name,
});

export { toProduct };
