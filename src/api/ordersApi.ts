import axios from 'axios';
import { ENV } from '../config/env';
import { Order } from '../types/order';
import { CartItem } from '../types/cart';

const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
});

export const createRazorpayOrder = async (amount: number) => {
  const { data } = await apiClient.post('/payment/create-order', { amount });
  return data; // Returns Razorpay order
};

export const verifyPayment = async (
  razorpay_order_id: string,
  razorpay_payment_id: string,
  razorpay_signature: string
) => {
  const { data } = await apiClient.post('/payment/verify', {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
  });
  return data;
};

export const createOrder = async (
  user_id: string,
  total: number,
  cart_items: CartItem[],
  payment_id: string
) => {
  const formattedItems = cart_items.map((item) => ({
    product_id: item.products?.id,
    quantity: item.quantity,
  }));

  const { data } = await apiClient.post('/orders', {
    user_id,
    total,
    items_summary: 'In-app purchase',
    payment_id,
    cart_items: formattedItems,
  });
  return data;
};

export const getOrders = async (userId: string): Promise<Order[]> => {
  const { data } = await apiClient.get<Order[]>(`/orders/${userId}`);
  return data;
};
