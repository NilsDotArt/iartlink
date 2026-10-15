import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchExhibition, placementLabel } from "@/lib/artworks";

export const Route = createFileRoute("/featured-artists")({
  head: () => ({
    meta: [
      { title: "Featured Artists — International Art Showcase" },
      { name: "description", content: "Best of Show and Merit Award winners of our juried online exhibitions." },
      { property: "og:title", content: "Featured Artists — International Art Showcase" },
      { property: "og:description", content: "Best of Show and Merit Award winners of our juried online exhibitions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Featured,
});

const tone = (p: number) => (p === 1 ? "text-gold" : p === 2 ? "text-silver" : "text-bronze");

function Featured() {
  const { data, isLoading } = useQuery({ queryKey: ["exhibition"], queryFn: fetchExhibition });
  const winners = (data?.artworks ?? []).filter((a) => a.placement).sort((a, b) => a.placement! - b.placement!);
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="eyebrow">Featured Artists</p>
      <h1 className="mt-2 text-6xl">Award winners</h1>
      <p className="mt-6 max-w-2xl text-muted-foreground">We highlight the winners of our juried online exhibitions — today's most talented artists.</p>
      {isLoading && <p className="mt-10 text-muted-foreground">Loading…</p>}
      {!isLoading && winners.length === 0 && <p className="mt-10 text-muted-foreground">Winners will be announced once the jury has decided.</p>}
      <div className="mt-16 space-y-20">
        {winners.map((w) => {
          const s = data!.submissions.find((x) => x.id === w.submission_id);
          return (
            <section key={w.id} className="grid gap-10 border-t border-border pt-10 md:grid-cols-[3fr_2fr]">
              {w.url && <img src={w.url} alt={w.title} loading="lazy" className="w-full shadow-frame" />}
              <div>
                <p className={`eyebrow ${tone(w.placement!)}`}>{placementLabel(w.placement)}</p>
                <h2 className="mt-2 text-4xl">{s?.artist_name}</h2>
                <p className="mt-4 font-serif text-xl italic">{w.title}{w.year ? `, ${w.year}` : ""}</p>
                <p className="text-xs text-muted-foreground">{w.media} · {w.dimensions}</p>
                <p className="mt-6 whitespace-pre-line text-sm text-muted-foreground">{s?.artist_statement}</p>
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
