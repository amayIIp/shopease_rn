import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getCart, addToCart, removeFromCart } from '../api/cartApi';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { useEffect } from 'react';

export const useCart = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);
  const setItems = useCartStore((state) => state.setItems);

  const cartQuery = useQuery({
    queryKey: ['cart', user?.id],
    queryFn: () => getCart(user!.id),
    enabled: !!user?.id,
  });

  useEffect(() => {
    if (cartQuery.data) {
      setItems(cartQuery.data);
    }
  }, [cartQuery.data, setItems]);

  const addMutation = useMutation({
    mutationFn: ({ productId, quantity }: { productId: number; quantity: number }) =>
      addToCart(user!.id, productId, quantity),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart', user?.id] });
    },
  });

  const removeMutation = useMutation({
    mutationFn: (itemId: number) => removeFromCart(itemId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart', user?.id] });
    },
  });

  return {
    cartQuery,
    addMutation,
    removeMutation,
  };
};
