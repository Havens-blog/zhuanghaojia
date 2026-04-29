/** Helpers for quote-result screen — parsing and formatting. */

import type { QuoteReview } from '../src/lib/api-types';

export interface Issue {
  icon: string;
  title: string;
  desc: string;
  tag: string;
  tagColor: string;
}

export function parseIssues(raw: string | null): Issue[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item: Record<string, string>) => ({
      icon: item.icon || (item.tagColor === '#008a05' ? '✓' : '⚠'),
      title: item.title || '',
      desc: item.desc || '',
      tag: item.tag || '',
      tagColor: item.tagColor || '#e07912',
    }));
  } catch {
    return [];
  }
}

export function getScoreColor(score: number): string {
  if (score >= 80) return '#008a05';
  if (score >= 60) return '#e07912';
  return '#ff385c';
}

export function deriveReviewData(review: QuoteReview | null) {
  const issues = parseIssues(review?.issues_data ?? null);
  const score = review?.health_score ?? 0;
  const scoreColor = getScoreColor(score);
  return { issues, score, scoreColor };
}
