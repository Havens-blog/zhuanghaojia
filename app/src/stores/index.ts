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

/** Render flow state — tracks progress across R2→R3→R4→R5→R6 */
interface RenderFlowState {
  roomType: string;
  style: string;
  photoUris: string[];
  genCount: number;
  selectedPlan: string;
  setRoomType: (room: string) => void;
  setStyle: (style: string) => void;
  setPhotoUris: (uris: string[]) => void;
  setGenCount: (count: number) => void;
  setSelectedPlan: (plan: string) => void;
  reset: () => void;
}

const INITIAL_RENDER_FLOW = {
  roomType: '',
  style: '',
  photoUris: [],
  genCount: 4,
  selectedPlan: 'A',
};

export const useRenderFlowStore = create<RenderFlowState>()((set) => ({
  ...INITIAL_RENDER_FLOW,
  setRoomType: (roomType) => set({ roomType }),
  setStyle: (style) => set({ style }),
  setPhotoUris: (photoUris) => set({ photoUris }),
  setGenCount: (genCount) => set({ genCount }),
  setSelectedPlan: (selectedPlan) => set({ selectedPlan }),
  reset: () => set(INITIAL_RENDER_FLOW),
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
