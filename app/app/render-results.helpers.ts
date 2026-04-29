/** Helper types and parsers for render-results screen. */

export interface PlanCard {
  id: string;
  label: string;
  tags: string[];
}

const FALLBACK_COLORS: string[] = [
  '#f8e8e0', '#e8ecf0', '#e8f0e4', '#f0ece4',
];

/** Parse result_image_urls from backend — supports both plan objects and plain strings. */
export function parsePlans(raw: string | null): PlanCard[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // Backend stores plan objects: [{id, label, tags}]
    return parsed.map((item: Record<string, unknown>, i: number) => {
      if (typeof item === 'string') {
        return { id: String.fromCharCode(65 + i), label: item, tags: [] };
      }
      return {
        id: (item.id as string) || String.fromCharCode(65 + i),
        label: (item.label as string) || `方案 ${String.fromCharCode(65 + i)}`,
        tags: Array.isArray(item.tags) ? (item.tags as string[]) : [],
      };
    });
  } catch {
    return [];
  }
}

/** Parse budget_estimate from backend. */
export function parseBudget(raw: string | null): { low: number; high: number; items: { name: string; amount: number }[] } | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

/** Get a fallback color for plan cards by index. */
export function getPlanColor(index: number): string {
  return FALLBACK_COLORS[index % FALLBACK_COLORS.length];
}
