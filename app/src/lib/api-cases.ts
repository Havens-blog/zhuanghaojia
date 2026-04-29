/** Case API — fetch renovation cases. */

import { api } from './api';
import type { Case, CaseListItem, Paginated } from './api-types';

export async function fetchCases(params?: {
  style?: string;
  city?: string;
  limit?: number;
  offset?: number;
}): Promise<Paginated<CaseListItem>> {
  const query = new URLSearchParams();
  if (params?.style) query.set('style', params.style);
  if (params?.city) query.set('city', params.city);
  if (params?.limit) query.set('limit', String(params.limit));
  if (params?.offset) query.set('offset', String(params.offset));
  const { data, error } = await api.get<Paginated<CaseListItem>>(
    `/api/cases/?${query.toString()}`,
  );
  if (error || !data) return { items: [], total: 0 };
  return data;
}

export async function fetchCaseDetail(caseId: number): Promise<Case | null> {
  const { data, error } = await api.get<Case>(`/api/cases/${caseId}`);
  if (error || !data) return null;
  return data;
}

export async function fetchSimilarCases(
  caseId: number,
  limit = 5,
): Promise<CaseListItem[]> {
  const { data, error } = await api.get<CaseListItem[]>(
    `/api/cases/${caseId}/similar?limit=${limit}`,
  );
  if (error || !data) return [];
  return data;
}
