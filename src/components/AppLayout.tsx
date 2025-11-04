import { AppShell } from '@mantine/core';
import useProductsQuery from '@/hooks/useProductsQuery.ts';
import classes from '@/components/AppLayout.module.css';

const AppLayout = () => {
  const { isLoading, data } = useProductsQuery();

  return (
    <AppShell className={classes.cAppLayout}>
      isLoading: {isLoading ? 'true' : 'false'}
      <div></div>
      {data?.map(({ id, title }) => (
        <div key={id}>{title}</div>
      ))}
    </AppShell>
  );
};

export default AppLayout;
