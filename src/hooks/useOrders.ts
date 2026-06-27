import { useQuery } from '@tanstack/react-query';
import { getUserOrders } from '../api/orderApi';
import { useAuthStore } from '../store/authStore';

export const useOrders = () => {
  const user = useAuthStore((state: any) => state.user);
  
  return useQuery({
    queryKey: ['orders', user?.id],
    queryFn: () => getUserOrders(user!.id),
    enabled: !!user?.id,
  });
};
