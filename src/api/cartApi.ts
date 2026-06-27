import axios from 'axios';
import { ENV } from '../config/env';
import { CartItem } from '../types/cart';

const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
});

export const getCart = async (userId: string): Promise<CartItem[]> => {
  const { data } = await apiClient.get<CartItem[]>(`/cart/${userId}`);
  return data;
};

export const addToCart = async (userId: string, productId: number, quantity: number) => {
  const { data } = await apiClient.post('/cart', {
    user_id: userId,
    product_id: productId,
    quantity,
  });
  return data;
};

export const removeFromCart = async (itemId: number) => {
  const { data } = await apiClient.delete(`/cart/${itemId}`);
  return data;
};
