import { useMutation } from '@tanstack/react-query';
import { searchProductsVisual } from '../api/searchApi';

export const useVisualSearch = () => {
  return useMutation({
    mutationFn: ({ base64Image, deviceId, mode, dominantColors }: { base64Image: string; deviceId: string; mode: string; dominantColors: string[] }) =>
      searchProductsVisual(base64Image, deviceId, mode, dominantColors),
  });
};
