import { CATEGORY_FIELDS, type ArtCategories } from "./art-categories";

export type GalleryFilters = { price: string; medium: string; collection: string } & Partial<ArtCategories>;
type Art = { price_cents?: number | null; price_on_request?: boolean; media: string; placement?: number | null; created_at?: string } & Partial<ArtCategories>;

export const PRICE_RANGES = [
  { id: "all", label: "Any price", min: 0, max: Infinity },
  { id: "u1000", label: "Under $1,000", min: 0, max: 100000 },
  { id: "1000-5000", label: "$1,000 – $5,000", min: 100000, max: 500000 },
  { id: "o5000", label: "Over $5,000", min: 500000, max: Infinity },
];

export function matchesFilters(a: Art, f: GalleryFilters, now = Date.now()) {
  const r = PRICE_RANGES.find((x) => x.id === f.price);
  if (r && r.id !== "all") {
    if (a.price_on_request || a.price_cents == null) return false;
    if (a.price_cents < r.min || a.price_cents >= r.max) return false;
  }
  if (f.medium.trim() && !a.media.toLowerCase().includes(f.medium.trim().toLowerCase())) return false;
  if (f.collection === "awards" && !a.placement) return false;
  if (f.collection === "new" && (!a.created_at || now - Date.parse(a.created_at) > 30 * 864e5)) return false;
  for (const c of CATEGORY_FIELDS) {
    const want = f[c.key];
    if (want && a[c.key] !== want) return false;
  }
  return true;
}
