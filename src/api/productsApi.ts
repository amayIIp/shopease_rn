import axios from 'axios';
import { ENV } from '../config/env';
import { Product } from '../types/product';

const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
});

export const getProducts = async (category?: string): Promise<Product[]> => {
  const { data } = await apiClient.get<Product[]>('/products', {
    params: { category },
  });
  return data;
};

export const getProductById = async (id: number): Promise<Product> => {
  const { data } = await apiClient.get<Product>(`/products/${id}`);
  return data;
};
