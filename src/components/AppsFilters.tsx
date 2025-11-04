import { Table, Input } from '@mantine/core';

type Props = {
  nameValue: string;
  onNameChange: (name: string) => void;
  categoryValue: string;
  onCategoryChange: (name: string) => void;
};

const AppsFilters = ({
  nameValue,
  onNameChange,
  categoryValue,
  onCategoryChange,
}: Props) => {
  return (
    <Table withTableBorder>
      <Table.Thead>
        <Table.Tr>
          <Table.Th>Filters</Table.Th>
        </Table.Tr>
      </Table.Thead>
      <Table.Tbody>
        <Table.Tr>
          <Table.Td>
            <Input
              placeholder="Name Filter"
              value={nameValue}
              onChange={(event) => onNameChange(event.target.value)}
            />
          </Table.Td>
        </Table.Tr>
        <Table.Tr>
          <Table.Td>
            <Input
              placeholder="Category Filter"
              value={categoryValue}
              onChange={(event) => onCategoryChange(event.target.value)}
            />
          </Table.Td>
        </Table.Tr>
      </Table.Tbody>
    </Table>
  );
};
export default AppsFilters;
