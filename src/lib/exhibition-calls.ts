import type { Database } from '@/integrations/supabase/types';

export type ExhibitionCall = Database['public']['Tables']['exhibition_calls']['Row'] & { image_url?: string | null | undefined };
export const CALLS_QUERY_KEY = ['exhibition-calls'] as const;

// The nearest open exhibition is current; later exhibitions follow chronologically.
export function currentCalls(calls: ExhibitionCall[], now: number) {
  return calls.filter((call) => call.is_published && Date.parse(call.submission_deadline) > now)
    .sort((a, b) => Date.parse(a.starts_at) - Date.parse(b.starts_at) || Date.parse(b.created_at) - Date.parse(a.created_at));
}

export function twoWeeksLater(iso: string) {
  return new Date(Date.parse(iso) + 14 * 86400000).toISOString();
}

export function localDateInput(iso: string) {
  const date = new Date(iso);
  return new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
}