import { create } from 'zustand';
import { User } from '../types/user';

interface AuthState {
  user: User | null;
  accessToken: string | null;
  setSession: (user: User | null, accessToken: string | null) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  accessToken: null,
  setSession: (user, accessToken) => set({ user, accessToken }),
  logout: () => set({ user: null, accessToken: null }),
}));
