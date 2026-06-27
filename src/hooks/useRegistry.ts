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

import * as registryNewApi from '../api/registry';
import { useAuthStore } from '../store/authStore';

export const useUserRegistries = () => {
  const user = useAuthStore((state: any) => state.user);
  return useQuery({
    queryKey: ['registries', user?.id],
    queryFn: () => registryNewApi.getUserRegistries(user!.id),
    enabled: !!user?.id,
  });
};

export const useRegistryDashboard = (registryId?: string) => {
  return useQuery({
    queryKey: ['registryDashboard', registryId],
    queryFn: () => registryNewApi.getRegistryDashboard(registryId!),
    enabled: !!registryId,
  });
};

export const useCreateRegistry = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore((state: any) => state.user);
  return useMutation({
    mutationFn: registryNewApi.createRegistry,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['registries', user?.id] });
    },
  });
};

export const useContributeToRegistry = (registryId: string) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: { registry_item_id: string; contributor_name: string; amount: number; message: string }) =>
      registryNewApi.contributeToRegistry(registryId, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['registryDashboard', registryId] });
    },
  });
};

export const useSuggestRegistryCategories = () => {
  return useMutation({
    mutationFn: registryNewApi.suggestRegistryCategories,
  });
};
