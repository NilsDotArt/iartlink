import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchExhibition, placementLabel } from "@/lib/artworks";

export const Route = createFileRoute("/exhibition")({
  head: () => ({
    meta: [
      { title: "Online Gallery — International Art Showcase" },
      { name: "description", content: "The selected artists and works of this year's juried exhibition." },
      { property: "og:title", content: "Online Gallery — International Art Showcase" },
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
  const artists = (data?.submissions ?? []).filter((s) => s.id !== winnerSub);

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="eyebrow">Online Gallery</p>
      <h1 className="mt-2 text-6xl">Current Exhibition</h1>
      {isLoading && <p className="mt-10 text-muted-foreground">Loading…</p>}
      {!isLoading && artists.length === 0 && (
        <p className="mt-10 text-muted-foreground">The exhibition will open once the jury has made its selection.</p>
      )}
      <div className="mt-16 space-y-24">
        {artists.map((s) => {
          const works = data!.artworks.filter((a) => a.submission_id === s.id);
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
