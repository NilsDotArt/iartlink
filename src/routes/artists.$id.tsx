import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchArtist, priceLabel } from "@/lib/portfolio";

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
  const { data, isLoading } = useQuery({ queryKey: ["artist", id], queryFn: () => fetchArtist(id) });
  if (isLoading) return <main className="mx-auto max-w-6xl px-6 py-16 text-muted-foreground">Loading…</main>;
  const p = data?.profile;
  if (!p) return <main className="mx-auto max-w-6xl px-6 py-16 text-muted-foreground">This portfolio isn't available. <Link to="/artists" className="underline">Browse artists</Link></main>;
  const contact = p.contact_email || "info@internationalartshowcase.com";
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="section-label">Artist portfolio{p.location ? ` · ${p.location}` : ""}</p>
      <h1 className="section-heading mt-3">{p.display_name}</h1>
      <div className="mt-8 grid gap-10 md:grid-cols-2">
        <p className="whitespace-pre-line text-muted-foreground">{p.statement}</p>
        <div>
          <p className="whitespace-pre-line text-sm text-muted-foreground">{p.biography}</p>
          <p className="mt-4 text-sm">
            <a className="underline" href={`mailto:${contact}`}>{contact}</a>
            {p.website && <> · <a className="underline" href={p.website.startsWith("http") ? p.website : `https://${p.website}`} target="_blank" rel="noreferrer">Website</a></>}
          </p>
        </div>
      </div>
      <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {data.works.map((w) => (
          <figure key={w.id}>
            {w.url && <img src={w.url} alt={w.title} loading="lazy" className="w-full shadow-frame" />}
            <figcaption className="mt-3">
              <p className="font-serif text-xl italic">{w.title}{w.year ? `, ${w.year}` : ""}</p>
              <p className="text-xs text-muted-foreground">{w.media} · {w.dimensions}</p>
              <p className="text-xs text-muted-foreground">{[w.medium_category, w.subject, w.style].filter(Boolean).join(" · ")}</p>
              <p className="mt-1 text-sm">{priceLabel(w)}</p>
              <a className="mt-2 inline-block text-sm underline underline-offset-4 hover:text-gold-ink" href={`mailto:${contact}?subject=${encodeURIComponent(`Inquiry: "${w.title}"`)}`}>Inquire about this work</a>
            </figcaption>
          </figure>
        ))}
      </div>
    </main>
  );
}
