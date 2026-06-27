import { useMutation } from '@tanstack/react-query';
import { searchProductsText } from '../api/searchApi';

export const useProductSearch = () => {
  return useMutation({
    mutationFn: ({ query, deviceId }: { query: string; deviceId: string }) =>
      searchProductsText(query, deviceId),
  });
};
