/** Render API — AI render task management. */

import { api } from './api';
import type { RenderTask } from './api-types';

export async function createRenderTask(data: {
  room_type: string;
  style: string;
  photo_uris?: string[];
  project_id?: number;
  render_count?: number;
}): Promise<RenderTask | null> {
  const res = await api.post<RenderTask>('/api/render/tasks', data);
  return res.data;
}

export async function fetchRenderTask(
  taskId: number,
): Promise<RenderTask | null> {
  const { data, error } = await api.get<RenderTask>(
    `/api/render/tasks/${taskId}`,
  );
  if (error || !data) return null;
  return data;
}

export async function fetchRenderTasks(
  projectId?: number,
): Promise<RenderTask[]> {
  const query = projectId ? `?project_id=${projectId}` : '';
  const { data, error } = await api.get<{ items: RenderTask[]; total: number }>(
    `/api/render/tasks${query}`,
  );
  if (error || !data) return [];
  return data.items;
}
