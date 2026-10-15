import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchArtist, priceLabel } from "@/lib/portfolio";
import { SaveArt } from "@/components/membership/SaveArt";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/artists/$id")({
  head: () => ({
    meta: [
      { title: "Artist Portfolio — International Art Showcase" },
      { name: "description", content: "A juried artist portfolio on International Art Showcase. Contact the artist directly to buy." },
      { property: "og:title", content: "Artist Portfolio — International Art Showcase" },
      { property: "og:description", content: "A juried artist portfolio on International Art Showcase." },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ArtistPage,
});

function ArtistPage() {
  const { id } = Route.useParams();
  const [collection, setCollection] = useState("");
  useEffect(() => { let visitor = sessionStorage.getItem("ias-visitor"); if (!visitor) { visitor = crypto.randomUUID(); sessionStorage.setItem("ias-visitor", visitor); } void supabase.rpc("record_portfolio_visit", { artist: id, visitor }); }, [id]);
  const { data, isLoading } = useQuery({ queryKey: ["artist", id], queryFn: () => fetchArtist(id) });
  if (isLoading) return <main className="mx-auto max-w-6xl px-6 py-16 text-muted-foreground">Loading…</main>;
  const p = data?.profile;
  if (!p) return <main className="mx-auto max-w-6xl px-6 py-16 text-muted-foreground">This portfolio isn't available. <Link to="/artists" className="underline">Browse artists</Link></main>;
  const contact = p.contact_email || "info@internationalartshowcase.com";
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="section-label">Artist portfolio{p.location ? ` · ${p.location}` : ""}</p>
      <h1 className="section-heading mt-3">{p.display_name}</h1>
      <div className="mt-8 grid gap-10 md:grid-cols-[220px_1fr_1fr]">
        {data.portrait ? <img src={data.portrait} alt={`Portrait of ${p.display_name}`} className="aspect-square w-full max-w-[220px] object-cover shadow-frame" /> : <div className="hidden md:block" />}
        <div><p className="section-label">Artist statement</p><p className="mt-2 whitespace-pre-line text-muted-foreground">{p.statement}</p></div>
        <div>
          <p className="section-label">Biography</p>
          <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{p.biography}</p>
          <p className="mt-4 text-sm">
            <a className="underline" href={`mailto:${contact}`}>{contact}</a>
            {p.website && <> · <a className="underline" href={p.website.startsWith("http") ? p.website : `https://${p.website}`} target="_blank" rel="noreferrer">Website</a></>}
          </p>
        </div>
      </div>
      {p.video_url && /^https:\/\//.test(p.video_url) && <div className="mt-10"><h2 className="text-3xl">In the studio</h2><a href={p.video_url} target="_blank" rel="noreferrer" className="mt-3 inline-block underline">Watch the artist’s video</a></div>}
      <select aria-label="Portfolio collection" className="mt-10 border border-border bg-background p-2" value={collection} onChange={e=>setCollection(e.target.value)}><option value="">All collections</option>{[...new Set(data.works.map(w=>w.collection_name).filter(Boolean))].map(c=><option key={c}>{c}</option>)}</select>
      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {data.works.filter(w=>!collection || w.collection_name===collection).map((w) => (
          <figure key={w.id}>
            {w.url && <img src={w.url} alt={w.title} loading="lazy" className="w-full shadow-frame" />}
            <figcaption className="mt-3">
              <p className="font-serif text-xl italic">{w.title}{w.year ? `, ${w.year}` : ""}</p>
              <p className="text-xs text-muted-foreground">{w.media} · {w.dimensions}</p>
              <p className="text-xs text-muted-foreground">{[w.medium_category, w.subject, w.style, w.size_class, w.orientation].filter(Boolean).join(" · ")}</p>
              <p className="mt-1 text-sm">{priceLabel(w)}</p>
              <SaveArt id={w.id} source="portfolio" />
              <a className="mt-2 inline-block text-sm underline underline-offset-4 hover:text-gold-ink" href={`mailto:${contact}?subject=${encodeURIComponent(`Inquiry: "${w.title}"`)}`}>Inquire about this work</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
