import { useQuery } from '@tanstack/react-query';
import { type AppsRequestParams, getApps } from '@/api/apps/requests.ts';

const useAppsQuery = ({ appName, category }: AppsRequestParams) =>
  useQuery({
    queryKey: ['apps', appName, category],
    queryFn: () => getApps({ appName, category, pageNumber: 0, pageSize: 25 }),
    staleTime: 1000 * 60,
  });

export default useAppsQuery;
