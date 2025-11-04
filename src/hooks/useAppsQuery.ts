import { useQuery } from '@tanstack/react-query';
import { type AppsRequestParams, getApps } from '@/api/apps/requests.ts';

const useAppsQuery = ({
  appName,
  category,
  pageNumber,
  pageSize,
}: AppsRequestParams) =>
  useQuery({
    queryKey: ['apps', appName, category, pageNumber, pageSize],
    queryFn: () => getApps({ appName, category, pageNumber, pageSize }),
    staleTime: 1000 * 60,
  });

export default useAppsQuery;
