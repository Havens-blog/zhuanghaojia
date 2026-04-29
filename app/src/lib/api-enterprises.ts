/** Enterprise API — search and detail. */

import { api } from './api';
import type { Enterprise } from './api-types';

interface EnterpriseListItem {
  id: number;
  name: string;
  business_type: string | null;
  location: string | null;
  health_score: number | null;
  rating: number | null;
  completed_projects: number;
}

interface EnterpriseSearchResult {
  items: EnterpriseListItem[];
  total: number;
}

export async function searchEnterprises(params?: {
  q?: string;
  limit?: number;
  offset?: number;
}): Promise<EnterpriseSearchResult> {
  const query = new URLSearchParams();
  if (params?.q) query.set('q', params.q);
  if (params?.limit) query.set('limit', String(params.limit));
  if (params?.offset) query.set('offset', String(params.offset));
  const { data, error } = await api.get<EnterpriseSearchResult>(
    `/api/enterprises/search?${query.toString()}`,
  );
  if (error || !data) return { items: [], total: 0 };
  return data;
}

export async function fetchEnterpriseDetail(
  enterpriseId: number,
): Promise<Enterprise | null> {
  const { data, error } = await api.get<Enterprise>(
    `/api/enterprises/${enterpriseId}`,
  );
  if (error || !data) return null;
  return data;
}
