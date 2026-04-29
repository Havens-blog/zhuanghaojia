/** Centralised API client — all requests go through here. */

import { useAuthStore } from '../stores';

const BASE_URL = __DEV__
  ? 'http://localhost:8000'
  : 'https://api.zhuanghaojia.com';

interface ApiResponse<T> {
  data: T | null;
  error: string | null;
  status: number;
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<ApiResponse<T>> {
  const token = useAuthStore.getState().token;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
    const text = await res.text();

    if (!res.ok) {
      const body = text ? JSON.parse(text) : {};
      if (res.status === 401) {
        useAuthStore.getState().logout();
      }
      return { data: null, error: body.detail || '请求失败', status: res.status };
    }

    const data = text ? JSON.parse(text) : null;
    return { data, error: null, status: res.status };
  } catch (err) {
    return { data: null, error: '网络连接失败', status: 0 };
  }
}

export const api = {
  get: <T>(path: string) => request<T>(path, { method: 'GET' }),
  post: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'POST', body: body ? JSON.stringify(body) : undefined }),
  put: <T>(path: string, body?: unknown) =>
    request<T>(path, { method: 'PUT', body: body ? JSON.stringify(body) : undefined }),
  del: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
};
