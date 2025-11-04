import { useCallback, useEffect, useState } from 'react';
import { Stack, Grid, Loader } from '@mantine/core';
import AppsTable from '@/components/AppsTable.tsx';
import AppsFilters from '@/components/AppsFilters.tsx';
import useAppsQuery from '@/hooks/useAppsQuery.ts';
import Paginator from '@/components/Paginator.tsx';
import type { PageSize } from '@/api/apps/requests.ts';
import useFilters from '@/hooks/useFilters.ts';

const AppsDiscovery = () => {
  const {
    nameSearch,
    categorySearch,
    setNameSearchValue,
    setCategorySearchValue,
  } = useFilters();
  const [pageSize, setPageSize] = useState<PageSize>(25);
  const [activePage, setActivePage] = useState(1);
  const handlePageSizeChange = useCallback((pageSize: PageSize) => {
    setPageSize(pageSize);
    setActivePage(1);
  }, []);

  const { isLoading, data, isError } = useAppsQuery({
    appName: nameSearch,
    category: categorySearch,
    pageNumber: activePage - 1,
    pageSize,
  });

  useEffect(() => {
    setActivePage(1);
  }, [nameSearch, categorySearch]);

  if (isError) return <div>Something went wrong</div>;

  return (
    <Grid>
      <Grid.Col span={10}>
        {isLoading ? (
          <Loader />
        ) : data?.apps.length !== 0 ? (
          <Stack>
            <AppsTable data={data?.apps ?? []} />
            <Paginator
              total={data?.total}
              pageSize={pageSize}
              activePage={activePage}
              setPage={setActivePage}
              setPageSize={handlePageSizeChange}
            />
          </Stack>
        ) : (
          <div>Nothing was found, try to adjust you filters</div>
        )}
      </Grid.Col>
      <Grid.Col span={2}>
        <AppsFilters
          onNameChange={setNameSearchValue}
          onCategoryChange={setCategorySearchValue}
        />
      </Grid.Col>
    </Grid>
  );
};

export default AppsDiscovery;
