import { Grid, Loader } from '@mantine/core';
import AppsTable from '@/components/AppsTable.tsx';
import AppsFilters from '@/components/AppsFilters.tsx';

const AppsDiscovery = () => {
  const isError = false;
  const isLoading = false;
  const data = [
    {
      id: '1234',
      name: 'Zoom',
      category: 'Video conferencing',
      connection: 'Reco',
    },
  ];

  if (isLoading) return <Loader />;
  if (isError) return <div>Something went wrong</div>;
  if (data.length === 0) {
    return <div>Nothing was found, try to adjust you filters</div>;
  }

  return (
    <Grid>
      <Grid.Col span={10}>
        <AppsTable data={data} />
      </Grid.Col>
      <Grid.Col span={2}>
        <AppsFilters />
      </Grid.Col>
    </Grid>
  );
};

export default AppsDiscovery;
