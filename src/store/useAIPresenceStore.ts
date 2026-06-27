import { create } from 'zustand';
import { api } from '../api/client';
import Constants from 'expo-constants';

const DEVICE_ID = Constants.installationId || 'default-device-id';

interface AIPresenceState {
  bubbleMessage: string;
  bubbleVisible: boolean;
  bubbleIsTyping: boolean;
  activeContext: string;
  activeProductId: number | null;
  activeTab: number;
  cartCount: number;
  
  setContext: (context: string, productId?: number | null) => void;
  setTab: (tab: number, cartCount: number) => void;
  dismissBubble: () => void;
  fetchHint: () => Promise<void>;
}

export const useAIPresenceStore = create<AIPresenceState>((set, get) => ({
  bubbleMessage: '',
  bubbleVisible: false,
  bubbleIsTyping: false,
  activeContext: 'shop_browse',
  activeProductId: null,
  activeTab: 0,
  cartCount: 0,

  setContext: (context, productId = null) => {
    set({ activeContext: context, activeProductId: productId });
    get().fetchHint();
  },

  setTab: (tab, cartCount) => {
    set({ activeTab: tab, cartCount });
    const contexts = ['shop_browse', 'cart_empty', 'orders', 'registry'];
    const ctx = tab === 1 && cartCount > 0 ? 'cart_has_items' : contexts[tab] || 'idle';
    get().setContext(ctx);
  },

  dismissBubble: () => set({ bubbleVisible: false, bubbleIsTyping: false }),

  fetchHint: async () => {
    const { activeContext, activeTab, cartCount } = get();
    set({ bubbleVisible: true, bubbleIsTyping: true });
    
    try {
      const { data } = await api.post('/ai/presence/hint', {
        context: activeContext,
        cart_count: cartCount,
        tab: activeTab,
        device_id: DEVICE_ID
      });
      
      setTimeout(() => {
        set({ bubbleMessage: data.hint || '✦ Still here if you need me', bubbleIsTyping: false });
      }, 800);
      
      setTimeout(() => {
        get().dismissBubble();
      }, 5000);
    } catch (e) {
      setTimeout(() => {
        set({ bubbleMessage: '✦ Still here if you need me', bubbleIsTyping: false });
      }, 800);
      
      setTimeout(() => {
        get().dismissBubble();
      }, 5000);
    }
  }
}));
