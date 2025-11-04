import apiClient from '@/api/client.ts';
import type { AppsResponse, App } from '@/api/apps/types.ts';
import { toApp } from '@/api/apps/entites.ts';

type PageSize = 25 | 50;

type AppsRequestParams = {
  appName: string;
  category: string;
  pageNumber: number;
  pageSize: PageSize;
};

const getApps = async ({
  appName = '',
  category = '',
  pageSize,
  pageNumber,
}: AppsRequestParams): Promise<{ apps: App[]; total: number }> => {
  const params: AppsRequestParams = {
    appName,
    category,
    pageNumber,
    pageSize,
  };
  const { data } = await apiClient.put<AppsResponse>(
    '/api/v1/app-service/get-apps',
    params,
  );

  return {
    apps: data.appRows.map(toApp),
    total: data.totalCount,
  };
};

export type { AppsRequestParams, PageSize };
export { getApps };
