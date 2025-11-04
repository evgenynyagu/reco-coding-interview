import { useQuery } from '@tanstack/react-query';
import { getApps } from '@/api/apps/requests.ts';

const useAppsQuery = () =>
  useQuery({
    queryKey: ['apps'],
    queryFn: () => getApps(),
    staleTime: 1000 * 60,
  });

export default useAppsQuery;
