import { useQuery } from '@tanstack/react-query';
import { getProducts } from '@/api/products/requests.ts';

const useProductsQuery = () =>
  useQuery({
    queryKey: ['products'],
    queryFn: () => getProducts(),
    // staleTime: 1000 * 3600
    // enabled: Boolean(arg)
  });

export default useProductsQuery;
