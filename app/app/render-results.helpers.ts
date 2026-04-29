/** Helper types and parsers for render-results screen. */

export interface PlanCard {
  id: string;
  label: string;
  imageUrl: string;
  tags: string[];
}

export const FALLBACK_GRADIENTS: string[] = [
  '#f8e8e0', '#e8ecf0', '#e8f0e4', '#f0ece4',
];

export function parseImageUrls(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

export function parseBudget(raw: string | null): string | null {
  if (!raw) return null;
  try { return JSON.stringify(JSON.parse(raw), null, 2); } catch { return raw; }
}

export function buildPlans(imageUrls: string[]): PlanCard[] {
  return imageUrls.length > 0
    ? imageUrls.map((url, i) => ({
        id: String.fromCharCode(65 + i),
        label: `方案 ${String.fromCharCode(65 + i)}`,
        imageUrl: url,
        tags: [],
      }))
    : [];
}
