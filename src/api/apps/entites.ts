import type { AppApi, App } from '@/api/apps/types.ts';

const toApp = ({ appId, appName, category, appSources }: AppApi): App => ({
  id: appId,
  name: appName,
  category: category,
  connection: appSources.join(', '),
});

export { toApp };
