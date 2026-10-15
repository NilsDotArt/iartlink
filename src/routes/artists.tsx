import { createFileRoute, Link, Outlet, useMatchRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { fetchMarketplace, priceLabel } from "@/lib/portfolio";
import { matchesFilters, PRICE_RANGES, type GalleryFilters } from "@/lib/gallery-filters";
import { CategoryFilters } from "@/components/CategoryFields";
import { MEDIUM_CATEGORIES } from "@/lib/art-categories";

export const Route = createFileRoute("/artists")({
  validateSearch: (s: Record<string, unknown>): { category?: string; search?: boolean } => ({
    category: typeof s["category"] === "string" && MEDIUM_CATEGORIES.includes(s["category"]) ? s["category"] : "",
    search: s["search"] === true || s["search"] === "true",
  }),
  head: () => ({
    meta: [
      { title: "Artists & Marketplace — International Art Showcase" },
      { name: "description", content: "Browse juried artist portfolios and buy original art directly from the artists, commission-free." },
      { property: "og:title", content: "Artists & Marketplace — International Art Showcase" },
      { property: "og:description", content: "Browse juried artist portfolios and buy original art directly from the artists." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ArtistsLayout,
});

function ArtistsLayout() {
  const match = useMatchRoute();
  if (match({ to: "/artists/$id" })) return <Outlet />;
  return <Marketplace />;
}

function Marketplace() {
  const { category = "", search = false } = Route.useSearch();
  const searchRegion = useRef<HTMLDivElement>(null);
  const { data, isLoading } = useQuery({ queryKey: ["marketplace"], queryFn: fetchMarketplace });
  const [f, setF] = useState<GalleryFilters>({ price: "all", medium: "", collection: "all", medium_category: category });
  useEffect(() => {
    setF((previous) => ({ ...previous, medium_category: category }));
    if (search) searchRegion.current?.querySelector("select")?.focus();
  }, [category, search]);
  const names = new Map((data?.profiles ?? []).map((p) => [p.user_id, p.display_name]));
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const works = (data?.works ?? []).filter((w) => names.has(w.user_id) && matchesFilters(w, f) &&
    (!term || [w.title, names.get(w.user_id), w.media, w.medium_category, w.subject, w.style].join(" ").toLowerCase().includes(term)));
  const sel = "h-10 border border-border bg-background px-3 text-sm";
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="section-label">Artists & Marketplace</p>
      <h1 className="section-heading mt-3">Juried artist portfolios</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">
        Every artist here was accepted by our jury. Buy directly from the artist — IAS takes no commission.
      </p>
      {!!data?.profiles.length && (
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          {data.profiles.map((p) => (
            <Link key={p.user_id} to="/artists/$id" params={{ id: p.user_id }} className="font-serif text-xl italic underline-offset-4 hover:underline">{p.display_name}</Link>
          ))}
        </div>
      )}
      <div ref={searchRegion} className="mt-8 flex flex-wrap gap-3">
        <input aria-label="Search artwork" placeholder="Search title, artist, medium…" className={`${sel} min-w-64`} value={q} onChange={(e) => setQ(e.target.value)} />
        <select aria-label="Price range" className={sel} value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })}>
          {PRICE_RANGES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
        </select>
        <CategoryFilters value={f} onChange={(p) => setF({ ...f, ...p })} />
      </div>
      {isLoading && <p className="mt-10 text-muted-foreground">Loading…</p>}
      {!isLoading && works.length === 0 && <p className="mt-10 text-muted-foreground">No works match yet — try other filters.</p>}
      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {works.map((w) => (
          <figure key={w.id}>
            {w.url && <img src={w.url} alt={w.title} loading="lazy" className="aspect-[4/5] w-full object-cover shadow-frame" />}
            <figcaption className="mt-3">
              <p className="font-serif text-xl italic">{w.title}{w.year ? `, ${w.year}` : ""}</p>
              <Link to="/artists/$id" params={{ id: w.user_id }} className="text-sm underline-offset-4 hover:underline">{names.get(w.user_id)}</Link>
              <p className="text-xs text-muted-foreground">{w.media} · {w.dimensions}</p>
              <p className="text-xs text-muted-foreground">{[w.medium_category, w.subject, w.style, w.size_class, w.orientation].filter(Boolean).join(" · ")}</p>
              <p className="mt-1 text-sm">{priceLabel(w)}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
