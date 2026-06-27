import { useMutation, useQueryClient } from '@tanstack/react-query';
import { createRazorpayOrder, verifyPayment, createOrder } from '../api/ordersApi';
import { CartItem } from '../types/cart';
import { useAuthStore } from '../store/authStore';

export const useCheckout = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  return useMutation({
    mutationFn: async ({ amount, cartItems }: { amount: number; cartItems: CartItem[] }) => {
      // 1. Create order on backend
      const rzpOrder = await createRazorpayOrder(amount);
      
      // 2. Here we would launch the Razorpay UI, but this hook just exposes the API calls.
      // The component will handle the native Razorpay UI, then call the backend createOrder 
      // on success. We return the order so the component can use it.
      return { rzpOrder, cartItems, amount };
    },
  });
};

export const useCompleteOrder = () => {
  const queryClient = useQueryClient();
  const user = useAuthStore((state) => state.user);

  return useMutation({
    mutationFn: async ({
      total,
      cartItems,
      paymentId,
    }: {
      total: number;
      cartItems: CartItem[];
      paymentId: string;
    }) => {
      return createOrder(user!.id, total, cartItems, paymentId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cart', user?.id] });
    },
  });
};
