import axios from 'axios';
import { ENV } from '../config/env';
import { Product } from '../types/product';

const apiClient = axios.create({
  baseURL: ENV.API_BASE_URL,
});

export const searchProductsText = async (query: string, device_id: string): Promise<Product[]> => {
  const { data } = await apiClient.post('/ai/search', {
    query,
    device_id,
  });
  return data;
};

export const searchProductsVisual = async (
  base64_image: string,
  device_id: string,
  mode: string = 'object',
  dominant_colors: string[] = []
): Promise<any> => {
  const { data } = await apiClient.post('/ai/visual-search', {
    device_id,
    base64_image,
    vision_labels: ['object'], // Dummy label to bypass validation and trigger CLIP extractor
    mode,
    dominant_colors,
  });
  return data;
};
