import { useState } from 'react';
import { useDebouncedValue } from '@mantine/hooks';

const useFilters = () => {
  const [nameSearchValue, setNameSearchValue] = useState('');
  const [debouncedNameSearchValue] = useDebouncedValue(nameSearchValue, 300);
  const [categorySearchValue, setCategorySearchValue] = useState('');
  const [debouncedCategorySearchValue] = useDebouncedValue(
    categorySearchValue,
    300,
  );

  return {
    nameSearch: debouncedNameSearchValue,
    categorySearch: debouncedCategorySearchValue,
    setNameSearchValue,
    setCategorySearchValue,
  };
};

export default useFilters;
