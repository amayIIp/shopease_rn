import { useMutation } from '@tanstack/react-query';
import { searchProductsVisual } from '../api/searchApi';

export const useVisualSearch = () => {
  return useMutation({
    mutationFn: ({ base64Image, deviceId }: { base64Image: string; deviceId: string }) =>
      searchProductsVisual(base64Image, deviceId),
  });
};
