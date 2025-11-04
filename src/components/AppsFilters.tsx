import { Table, Input } from '@mantine/core';
import { useCallback, useState } from 'react';

type Props = {
  onNameChange: (name: string) => void;
  onCategoryChange: (name: string) => void;
};

const AppsFilters = ({ onNameChange, onCategoryChange }: Props) => {
  const [name, setName] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const handleNameChange = useCallback(
    (name: string) => {
      setName(name);
      onNameChange(name);
    },
    [onNameChange],
  );
  const handleCategoryChange = useCallback(
    (category: string) => {
      setCategory(category);
      onCategoryChange(category);
    },
    [onCategoryChange],
  );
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
              value={name}
              onChange={(event) => handleNameChange(event.target.value)}
            />
          </Table.Td>
        </Table.Tr>
        <Table.Tr>
          <Table.Td>
            <Input
              placeholder="Category Filter"
              value={category}
              onChange={(event) => handleCategoryChange(event.target.value)}
            />
          </Table.Td>
        </Table.Tr>
      </Table.Tbody>
    </Table>
  );
};
export default AppsFilters;
