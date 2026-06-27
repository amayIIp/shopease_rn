import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSavedItems, saveForLater, removeSavedItem } from '../api/registryApi';
import Constants from 'expo-constants';

const DEVICE_ID = Constants.installationId || 'default-device-id';

export const useSavedItems = () => {
  const queryClient = useQueryClient();

  const savedQuery = useQuery({
    queryKey: ['savedItems', DEVICE_ID],
    queryFn: () => getSavedItems(DEVICE_ID),
  });

  const saveMutation = useMutation({
    mutationFn: (productId: number) => saveForLater(DEVICE_ID, productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['savedItems', DEVICE_ID] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (productId: number) => removeSavedItem(DEVICE_ID, productId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['savedItems', DEVICE_ID] });
    },
  });

  return {
    savedQuery,
    saveMutation,
    removeMutation,
  };
};
