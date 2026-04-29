import { create } from 'zustand';

interface User {
  id: string;
  phone: string;
  nickname: string;
  membership: 'free' | 'pro';
  membershipExpiresAt?: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  setUser: (user) => set({ user, isAuthenticated: true }),
  setToken: (token) => set({ token }),
  logout: () => set({ user: null, token: null, isAuthenticated: false }),
}));

/** Usage counts for free-tier limiting */
interface UsageState {
  renderCount: number;
  quoteReviewCount: number;
  inspectionCount: number;
  maxFreeRender: number;
  maxFreeQuoteReview: number;
  maxFreeInspection: number;
  incrementRender: () => void;
  incrementQuoteReview: () => void;
  incrementInspection: () => void;
  canRender: () => boolean;
  canQuoteReview: () => boolean;
  canInspect: () => boolean;
}

export const useUsageStore = create<UsageState>((set, get) => ({
  renderCount: 0,
  quoteReviewCount: 0,
  inspectionCount: 0,
  maxFreeRender: 3,
  maxFreeQuoteReview: 3,
  maxFreeInspection: 5,
  incrementRender: () => set((s) => ({ renderCount: s.renderCount + 1 })),
  incrementQuoteReview: () => set((s) => ({ quoteReviewCount: s.quoteReviewCount + 1 })),
  incrementInspection: () => set((s) => ({ inspectionCount: s.inspectionCount + 1 })),
  canRender: () => get().renderCount < get().maxFreeRender,
  canQuoteReview: () => get().quoteReviewCount < get().maxFreeQuoteReview,
  canInspect: () => get().inspectionCount < get().maxFreeInspection,
}));
