import { vi, describe, it, expect, type Mock } from 'vitest';
import AppLayout from '@/components/AppLayout';
import useProductsQuery from '@/hooks/useProductsQuery.ts';
import renderWithProviders from '@/test/utils/renderWithProviders.tsx';

vi.mock('@/hooks/useProductsQuery.ts', () => ({
  default: vi.fn(),
}));

const mockedApiRequestQuery = useProductsQuery as Mock;

describe('AppLayout', () => {
  it('renders loading state', () => {
    mockedApiRequestQuery.mockReturnValueOnce({
      data: [],
      isLoading: true,
    });

    const { asFragment } = renderWithProviders(<AppLayout />);
    expect(asFragment()).toMatchSnapshot();
  });

  it('renders data', () => {
    mockedApiRequestQuery.mockReturnValueOnce({
      data: [{ title: 'hey' }],
      isLoading: false,
    });

    const { asFragment } = renderWithProviders(<AppLayout />);
    expect(asFragment()).toMatchSnapshot();
  });
});
