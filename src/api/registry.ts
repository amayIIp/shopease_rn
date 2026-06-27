import { api } from './client';

export interface Registry {
  id: string;
  user_id: string;
  event_type: string;
  event_date: string;
  event_location: string;
  budget: number;
  share_token: string;
  is_public: boolean;
}

export interface RegistryItem {
  id: string;
  price_snapshot: number;
  total_contributed: number;
  is_fully_funded: boolean;
  quantity_requested: number;
  quantity_received: number;
  is_most_wanted: boolean;
  product: {
    id: number;
    name: string;
    image_url: string;
    price: number;
  };
}

export interface RegistryStats {
  total_items: number;
  purchased_items: number;
  pending_items: number;
  budget_total: number;
  budget_used: number;
  budget_remaining: number;
  completion_pct: number;
  days_until_event: number;
}

export interface RegistryDashboard {
  registry: Registry;
  stats: RegistryStats;
  items: RegistryItem[];
}

export const getRegistryDashboard = async (registryId: string): Promise<RegistryDashboard> => {
  const { data } = await api.get(`/registry/${registryId}/dashboard`);
  return data;
};

export const getUserRegistries = async (userId: string): Promise<Registry[]> => {
  const { data } = await api.get(`/registry/user/${userId}`);
  return data;
};

export const createRegistry = async (payload: {
  user_id: string;
  event_type: string;
  event_date: string;
  event_location: string;
  is_public: boolean;
}): Promise<Registry> => {
  const { data } = await api.post('/registry', payload);
  return data;
};

export const contributeToRegistry = async (
  registryId: string,
  payload: { registry_item_id: string; contributor_name: string; amount: number; message: string }
): Promise<any> => {
  const { data } = await api.post(`/registry/${registryId}/contribute`, payload);
  return data;
};

export const suggestRegistryCategories = async (payload: {
  event_type: string;
  budget: number;
  existing_categories: string[];
}): Promise<any> => {
  const { data } = await api.post('/ai/registry/suggest', payload);
  return data;
};
