import { api } from './client';

export interface OrderItem {
  id: string;
  product_id: number;
  quantity: number;
  price_snapshot: number;
  product: {
    name: string;
    image_url: string;
  };
}

export interface Order {
  id: string;
  user_id: string;
  total_amount: number;
  status: string;
  created_at: string;
  shipping_address: string;
  items: OrderItem[];
}

export const getUserOrders = async (userId: string): Promise<Order[]> => {
  const { data } = await api.get(`/orders/${userId}`);
  return data;
};
