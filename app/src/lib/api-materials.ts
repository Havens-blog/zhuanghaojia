/** Material API — search and price comparison. */

import { api } from './api';
import type { Material, MaterialPrice, Paginated } from './api-types';

interface MaterialListItem {
  id: number;
  name: string;
  brand: string | null;
  model: string | null;
  category: string;
  specification: string | null;
  prices: MaterialPrice[];
}

export async function searchMaterials(params?: {
  q?: string;
  category?: string;
  limit?: number;
  offset?: number;
}): Promise<Paginated<MaterialListItem>> {
  const query = new URLSearchParams();
  if (params?.q) query.set('q', params.q);
  if (params?.category) query.set('category', params.category);
  if (params?.limit) query.set('limit', String(params.limit));
  if (params?.offset) query.set('offset', String(params.offset));
  const { data, error } = await api.get<Paginated<MaterialListItem>>(
    `/api/materials/search?${query.toString()}`,
  );
  if (error || !data) return { items: [], total: 0 };
  return data;
}

export async function fetchMaterialDetail(
  materialId: number,
): Promise<Material | null> {
  const { data, error } = await api.get<Material>(
    `/api/materials/${materialId}`,
  );
  if (error || !data) return null;
  return data;
}

export async function fetchMaterialCategories(): Promise<string[]> {
  const { data, error } = await api.get<string[]>(
    '/api/materials/categories',
  );
  if (error || !data) return [];
  return data;
}
