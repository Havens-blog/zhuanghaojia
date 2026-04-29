/** Contract API — upload and review. */

import { api } from './api';
import type { Contract, ContractReview } from './api-types';

export async function uploadContract(file: File): Promise<Contract | null> {
  // Use raw fetch for multipart/form-data — api helper only does JSON
  const token = (await import('../stores')).useAuthStore.getState().token;
  const formData = new FormData();
  formData.append('file', file);
  const res = await fetch('http://localhost:8000/api/contracts/upload', {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: formData,
  });
  if (!res.ok) return null;
  return res.json();
}

export async function fetchContractReview(
  reviewId: number,
): Promise<ContractReview | null> {
  const { data, error } = await api.get<ContractReview>(
    `/api/contracts/reviews/${reviewId}`,
  );
  if (error || !data) return null;
  return data;
}
