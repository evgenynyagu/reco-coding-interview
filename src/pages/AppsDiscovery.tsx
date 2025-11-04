import { useCallback, useState } from 'react';
import { Stack, Grid, Loader } from '@mantine/core';
import { useDebouncedValue } from '@mantine/hooks';
import AppsTable from '@/components/AppsTable.tsx';
import AppsFilters from '@/components/AppsFilters.tsx';
import useAppsQuery from '@/hooks/useAppsQuery.ts';
import Paginator from '@/components/Paginator.tsx';
import type { PageSize } from '@/api/apps/requests.ts';

const AppsDiscovery = () => {
  const [nameSearchValue, setNameSearchValue] = useState('');
  const [debouncedNameSearchValue] = useDebouncedValue(nameSearchValue, 300);
  const [categorySearchValue, setCategorySearchValue] = useState('');
  const [debouncedCategorySearchValue] = useDebouncedValue(
    categorySearchValue,
    300,
  );

  const [pageSize, setPageSize] = useState<PageSize>(50);
  const [activePage, setActivePage] = useState(1);

  const handlePageSizeChange = useCallback((pageSize: PageSize) => {
    setPageSize(pageSize);
    setActivePage(1);
  }, []);

  const { isLoading, data, isError } = useAppsQuery({
    appName: debouncedNameSearchValue,
    category: debouncedCategorySearchValue,
    pageNumber: activePage - 1,
    pageSize,
  });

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
          nameValue={nameSearchValue}
          onNameChange={setNameSearchValue}
          categoryValue={categorySearchValue}
          onCategoryChange={setCategorySearchValue}
        />
      </Grid.Col>
    </Grid>
  );
};

export default AppsDiscovery;
