import { supabase } from "@/integrations/supabase/client";
import { withUrls } from "@/lib/artworks";

export async function fetchMarketplace() {
  const [{ data: profiles, error }, { data: works }] = await Promise.all([
    supabase.from("artist_profiles").select("*").eq("status", "approved").order("display_name"),
    supabase.from("portfolio_works").select("*").order("created_at", { ascending: false }),
  ]);
  if (error) throw error;
  return { profiles: profiles ?? [], works: await withUrls(works ?? []) };
}

export async function fetchArtist(id: string) {
  const [{ data: profile }, { data: works }] = await Promise.all([
    supabase.from("artist_profiles").select("*").eq("user_id", id).maybeSingle(),
    supabase.from("portfolio_works").select("*").eq("user_id", id).order("created_at", { ascending: false }),
  ]);
  const portrait = profile?.portrait_path
    ? (await supabase.storage.from("artworks").createSignedUrl(profile.portrait_path, 3600)).data?.signedUrl
    : undefined;
  return { profile, portrait, works: await withUrls(works ?? []) };
}

export const priceLabel = (w: { price_cents: number | null; price_on_request: boolean }) =>
  w.price_on_request || w.price_cents == null ? "Price on request" : `$${(w.price_cents / 100).toLocaleString("en-US")}`;
