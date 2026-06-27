import axios from 'axios';
import { ENV } from '../config/env';

const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
});

export const saveForLater = async (deviceId: string, productId: number) => {
  const { data } = await apiClient.post('/cart/save-for-later', {
    device_id: deviceId,
    product_id: productId,
  });
  return data;
};

export const getSavedItems = async (deviceId: string) => {
  const { data } = await apiClient.get(`/cart/saved/${deviceId}`);
  return data;
};

export const removeSavedItem = async (deviceId: string, productId: number) => {
  const { data } = await apiClient.delete('/cart/save-for-later', {
    data: { device_id: deviceId, product_id: productId },
  });
  return data;
};
