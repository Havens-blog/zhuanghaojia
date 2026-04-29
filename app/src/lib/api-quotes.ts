/** Quote API — upload, review, and history. */

import { api } from './api';
import type { Quote, QuoteReview, Paginated } from './api-types';

export async function uploadQuote(data: {
  source_name?: string;
  total_amount?: number;
  raw_text?: string;
  project_id?: number;
}): Promise<Quote | null> {
  const res = await api.post<Quote>('/api/quotes/upload', data);
  return res.data;
}

export async function fetchQuoteReview(
  reviewId: number,
): Promise<QuoteReview | null> {
  const { data, error } = await api.get<QuoteReview>(
    `/api/quotes/reviews/${reviewId}`,
  );
  if (error || !data) return null;
  return data;
}

export async function fetchUserQuotes(): Promise<Paginated<Quote>> {
  const { data, error } = await api.get<Paginated<Quote>>(
    '/api/quotes/',
  );
  if (error || !data) return { items: [], total: 0 };
  return data;
}
