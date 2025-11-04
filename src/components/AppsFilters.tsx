import { Table, Input } from '@mantine/core';

const AppsFilters = () => {
  return (
    <Table>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Filters</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        <Table.Tr>
          <Table.Td>
            <Input placeholder="Name Filter" />
          </Table.Td>
        </Table.Tr>
        <Table.Tr>
          <Table.Td>
            <Input placeholder="Category Filter" />
          </Table.Td>
        </Table.Tr>
      </Table.Tbody>
    </Table>
  );
};
export default AppsFilters;
