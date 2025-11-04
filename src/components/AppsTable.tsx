import { Table } from '@mantine/core';
import type { App } from '@/api/apps/types.ts';
import { useCallback, useMemo, useState } from 'react';

type Props = {
  data: App[];
};

type SortingOrder = 'asc' | 'desc';
type SortingOptions = keyof App;

const AppsTable = ({ data }: Props) => {
  const [sortingOrder, setSortingOrder] = useState<SortingOrder>('asc');
  const [sorting, setSorting] = useState<SortingOptions | null>(null);
  const onTableCellClick = useCallback(
    (term: SortingOptions) => {
      if (term === sorting) {
        setSortingOrder(sortingOrder === 'asc' ? 'desc' : 'asc');
      } else {
        setSortingOrder('asc');
        setSorting(term);
      }
    },
    [sorting, sortingOrder],
  );

  const sortedData = useMemo(() => {
    if (sorting === null) return data;

    const sortedData: App[] = data?.sort((a, b) => {
      const aVal = a[sorting];
      const bVal = b[sorting];
      const dir = sortingOrder === 'asc' ? 1 : -1;
      return aVal > bVal ? dir : -dir;
    });

    return sortedData;
  }, [sorting, sortingOrder, data]);

  return (
    <Table.ScrollContainer minWidth={500} maxHeight={'85vh'}>
      <Table withTableBorder>
        <Table.Thead>
          <Table.Tr>
            <Table.Th
              onClick={() => onTableCellClick('name')}
              style={{ cursor: 'pointer', userSelect: 'none' }}
            >
              Name
            </Table.Th>
            <Table.Th
              onClick={() => onTableCellClick('category')}
              style={{ cursor: 'pointer', userSelect: 'none' }}
            >
              Category
            </Table.Th>
            <Table.Th
              onClick={() => onTableCellClick('connection')}
              style={{ cursor: 'pointer', userSelect: 'none' }}
            >
              Connection
            </Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {sortedData?.map(({ id, name, category, connection }) => (
            <Table.Tr key={id}>
              <Table.Td>{name}</Table.Td>
              <Table.Td>{category}</Table.Td>
              <Table.Td>{connection}</Table.Td>
            </Table.Tr>
          ))}
        </Table.Tbody>
      </Table>
    </Table.ScrollContainer>
  );
};
export default AppsTable;
