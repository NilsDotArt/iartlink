import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { formatUsd } from "@/lib/pricing";
import { CategoryFilters } from "@/components/CategoryFields";
import { matchesFilters, PRICE_RANGES, type GalleryFilters } from "@/lib/gallery-filters";
import { fetchExhibition, placementLabel } from "@/lib/artworks";
import { SaveArt } from "@/components/membership/SaveArt";

export const Route = createFileRoute("/exhibition")({
  head: () => ({
    meta: [
      { title: "Discover Art — International Art Showcase" },
      { name: "description", content: "The selected artists and works of this year's juried exhibition." },
      { property: "og:title", content: "Discover Art — International Art Showcase" },
      { property: "og:description", content: "The selected artists and works of this year's juried exhibition." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Exhibition,
});

function Exhibition() {
  const { data, isLoading } = useQuery({ queryKey: ["exhibition"], queryFn: fetchExhibition });
  // First-place winner is featured on the home page; everyone else forms the group show.
  const winnerSub = data?.artworks.find((a) => a.placement === 1)?.submission_id;
  const [f, setF] = useState<GalleryFilters>({ price: "all", medium: "", collection: "all" });
  const visible = (data?.artworks ?? []).filter((a) => matchesFilters(a, f));
  const artists = (data?.submissions ?? []).filter((s) => s.id !== winnerSub && visible.some((a) => a.submission_id === s.id));
  const sel = "h-10 border border-border bg-background px-3 text-sm";

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="section-label">Discover Art</p>
      <h1 className="section-heading mt-3">Current Exhibition</h1>
      <p className="mt-4 max-w-2xl text-muted-foreground">Every work is juried. Buy directly from the artist — IAS takes no commission.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <select aria-label="Price range" className={sel} value={f.price} onChange={(e) => setF({ ...f, price: e.target.value })}>
          {PRICE_RANGES.map((r) => <option key={r.id} value={r.id}>{r.label}</option>)}
        </select>
        <input aria-label="Medium" placeholder="Medium (e.g. oil)" className={sel} value={f.medium} onChange={(e) => setF({ ...f, medium: e.target.value })} />
        <select aria-label="Collection" className={sel} value={f.collection} onChange={(e) => setF({ ...f, collection: e.target.value })}>
          <option value="all">All works</option>
          <option value="new">New this month</option>
          <option value="awards">Award winners</option>
        </select>
        <CategoryFilters value={f} onChange={(p) => setF({ ...f, ...p })} />
      </div>
      {isLoading && <p className="mt-10 text-muted-foreground">Loading…</p>}
      {!isLoading && artists.length === 0 && (
        <p className="mt-10 text-muted-foreground">No exhibition works match yet — try other filters, or <a href="/artists" className="underline underline-offset-4">search all artist portfolios</a>.</p>
      )}
      <div className="mt-16 space-y-24">
        {artists.map((s) => {
          const works = visible.filter((a) => a.submission_id === s.id);
          return (
            <section key={s.id} className="grid gap-10 border-t border-border pt-10 md:grid-cols-[1fr_2fr]">
              <div>
                <h2 className="text-4xl">{s.artist_name}</h2>
                <p className="mt-4 whitespace-pre-line text-sm text-muted-foreground">{s.artist_statement}</p>
                <p className="eyebrow mt-6">Biography</p>
                <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{s.biography}</p>
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                {works.map((w) => (
                  <figure key={w.id}>
                    {w.url && <img src={w.url} alt={w.title} loading="lazy" className="w-full shadow-frame" />}
                    <figcaption className="mt-3">
                      {placementLabel(w.placement) && (
                        <span className={`eyebrow ${w.placement === 2 ? "text-silver" : "text-bronze"}`}>{placementLabel(w.placement)}</span>
                      )}
                      <p className="font-serif text-xl italic">{w.title}{w.year ? `, ${w.year}` : ""}</p>
                      <p className="text-xs text-muted-foreground">{w.media} · {w.dimensions}</p>
                      <p className="mt-1 text-sm">{w.price_on_request || w.price_cents == null ? "Price on request" : formatUsd(w.price_cents)}</p>
                      <SaveArt id={w.id} source="exhibition" />
                      <a className="mt-2 inline-block text-sm underline underline-offset-4 hover:text-gold-ink" href={`mailto:info@internationalartshowcase.com?subject=${encodeURIComponent(`Inquiry: "${w.title}" by ${s.artist_name}`)}`}>Inquire about this work</a>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
