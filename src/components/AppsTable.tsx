import { Table } from '@mantine/core';
import type { App } from '@/api/apps/types.ts';

type Props = {
  data: App[];
};

const AppsTable = ({ data }: Props) => {
  return (
    <Table.ScrollContainer minWidth={500} maxHeight={'90vh'}>
      <Table withTableBorder>
        <Table.Thead>
          <Table.Tr>
            <Table.Th>Name</Table.Th>
            <Table.Th>Category</Table.Th>
            <Table.Th>Connection</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {data?.map(({ id, name, category, connection }) => (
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
