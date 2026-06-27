import { useQuery } from '@tanstack/react-query';
import { api } from '../api/client';
import { useCartStore } from '../store/cartStore';

export const useCartCoach = () => {
  const items = useCartStore((state) => state.items);
  
  return useQuery({
    queryKey: ['cart-coach', items],
    queryFn: async () => {
      const payload = {
        cart_items: items.map((i: any) => ({
          product_name: i.products.name,
          category: i.products.category,
          price: i.products.price,
          quantity: i.quantity
        }))
      };
      const { data } = await api.post('/ai/cart-coach', payload);
      return data;
    },
    enabled: items.length > 0,
    staleTime: 30000,
  });
};

export const useOccasionDetect = () => {
  const items = useCartStore((state) => state.items);
  
  return useQuery({
    queryKey: ['occasion-detect', items],
    queryFn: async () => {
      const payload = {
        cart_items: items.map((i: any) => ({
          name: i.products.name,
          category: i.products.category,
          tags: i.products.description?.split(' ') || []
        }))
      };
      const { data } = await api.post('/ai/occasion-detect', payload);
      return data;
    },
    enabled: items.length > 0,
    staleTime: 30000,
  });
};
