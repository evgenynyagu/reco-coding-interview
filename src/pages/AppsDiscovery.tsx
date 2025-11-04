import { Grid, Loader } from '@mantine/core';
import AppsTable from '@/components/AppsTable.tsx';
import AppsFilters from '@/components/AppsFilters.tsx';
import useAppsQuery from '@/hooks/useAppsQuery.ts';

const AppsDiscovery = () => {
  const { isLoading, data, isError } = useAppsQuery();

  if (isLoading) return <Loader />;
  if (isError) return <div>Something went wrong</div>;

  return (
    <Grid>
      <Grid.Col span={10}>
        {data?.apps.length !== 0 ? (
          <AppsTable data={data?.apps} />
        ) : (
          <div>Nothing was found, try to adjust you filters</div>
        )}
      </Grid.Col>
      <Grid.Col span={2}>
        <AppsFilters />
      </Grid.Col>
    </Grid>
  );
};

export default AppsDiscovery;
