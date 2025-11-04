import { useState } from 'react';
import { Grid, Loader } from '@mantine/core';
import { useDebouncedValue } from '@mantine/hooks';
import AppsTable from '@/components/AppsTable.tsx';
import AppsFilters from '@/components/AppsFilters.tsx';
import useAppsQuery from '@/hooks/useAppsQuery.ts';

const AppsDiscovery = () => {
  const [nameSearchValue, setNameSearchValue] = useState('');
  const [debouncedNameSearchValue] = useDebouncedValue(nameSearchValue, 300);
  const [categorySearchValue, setCategorySearchValue] = useState('');
  const [debouncedCategorySearchValue] = useDebouncedValue(
    categorySearchValue,
    300,
  );

  const { isLoading, data, isError } = useAppsQuery({
    appName: debouncedNameSearchValue,
    category: debouncedCategorySearchValue,
    pageNumber: 0,
    pageSize: 25,
  });

  if (isError) return <div>Something went wrong</div>;

  return (
    <Grid>
      <Grid.Col span={10}>
        {data?.apps.length !== 0 ? (
          <AppsTable data={data?.apps} />
        ) : isLoading ? (
          <Loader />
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
