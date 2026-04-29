/** Project API — CRUD for renovation projects. */

import { api } from './api';
import type { Project, Paginated } from './api-types';

export async function createProject(data: {
  title: string;
  area?: number;
  style?: string;
  budget_total?: number;
}): Promise<Project | null> {
  const res = await api.post<Project>('/api/projects/', data);
  return res.data;
}

export async function fetchProject(
  projectId: number,
): Promise<Project | null> {
  const { data, error } = await api.get<Project>(
    `/api/projects/${projectId}`,
  );
  if (error || !data) return null;
  return data;
}

export async function fetchUserProjects(): Promise<Paginated<Project>> {
  const { data, error } = await api.get<Paginated<Project>>(
    '/api/projects/',
  );
  if (error || !data) return { items: [], total: 0 };
  return data;
}

export async function updateProject(
  projectId: number,
  data: Partial<Pick<Project, 'title' | 'area' | 'style' | 'budget_total' | 'status' | 'notes'>>,
): Promise<Project | null> {
  const res = await api.put<Project>(`/api/projects/${projectId}`, data);
  return res.data;
}
