export interface Order {
  id: string;
  user_id: string;
  total: number;
  status: string;
  items_summary: string;
  image_url: string;
  payment_id: string;
  created_at: string;
}
