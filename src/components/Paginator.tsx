import { Pagination, Group, SegmentedControl } from '@mantine/core';
import type { PageSize } from '@/api/apps/requests.ts';

type Props = {
  total?: number;
  pageSize: PageSize;
  activePage: number;
  setPage: (page: number) => void;
  setPageSize: (page: PageSize) => void;
};

const Paginator = ({
  total = 0,
  pageSize,
  activePage,
  setPage,
  setPageSize,
}: Props) => (
  <Group>
    <Pagination
      total={Math.ceil(total / pageSize)}
      value={activePage}
      onChange={setPage}
    />
    <SegmentedControl
      data={['25', '50']}
      value={pageSize.toString()}
      onChange={(v) => setPageSize(Number(v) as PageSize)}
    ></SegmentedControl>
  </Group>
);

export default Paginator;
