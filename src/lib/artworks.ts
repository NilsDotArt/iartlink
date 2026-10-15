import { supabase } from "@/integrations/supabase/client";

export type Artwork = {
  id: string;
  submission_id: string;
  title: string;
  year: number | null;
  media: string;
  dimensions: string;
  price_cents?: number | null;
  price_on_request?: boolean;
  image_path: string;
  accepted: boolean;
  placement: number | null;
  created_at?: string;
  medium_category?: string; subject?: string; style?: string; size_class?: string; orientation?: string;
  url?: string | undefined;
};

export type Submission = {
  id: string;
  user_id: string;
  artist_name: string;
  artist_statement: string;
  biography: string;
  image_count: number;
  amount_cents: number;
  payment_status: string;
  created_at: string;
};

export async function withUrls<T extends { image_path: string }>(rows: T[]): Promise<(T & { url?: string | undefined })[]> {
  if (!rows.length) return rows;
  const { data } = await supabase.storage
    .from("artworks")
    .createSignedUrls(rows.map((r) => r.image_path), 60 * 60);
  return rows.map((r, i) => ({ ...r, url: data?.[i]?.signedUrl ?? undefined }));
}

export async function fetchExhibition() {
  const { data: arts, error } = await supabase
    .from("artworks")
    .select("*")
    .eq("accepted", true)
    .order("created_at");
  if (error) throw error;
  const ids = [...new Set((arts ?? []).map((a) => a.submission_id))];
  const { data: subs } = ids.length
    ? await supabase.from("submissions").select("*").in("id", ids)
    : { data: [] as Submission[] };
  const artworks = await withUrls((arts ?? []) as Artwork[]);
  return { artworks, submissions: (subs ?? []) as Submission[] };
}

export const placementLabel = (p: number | null) =>
  p === 1 ? "Best of Show" : p === 2 ? "Merit Award · Second" : p === 3 ? "Merit Award · Third" : null;
