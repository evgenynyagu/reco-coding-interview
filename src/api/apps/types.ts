type AppApi = {
  appId: string;
  appName: string;
  category: string;
  appSources: string[];
};

type AppsResponse = {
  appRows: AppApi[];
  totalCount: number;
};

type App = {
  id: string;
  name: string;
  category: string;
  connection: string;
};

export type { AppApi, AppsResponse, App };
