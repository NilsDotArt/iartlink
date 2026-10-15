import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import hero from "@/assets/gallery-hero.jpg";
import { Button } from "@/components/ui/button";
import { fetchExhibition } from "@/lib/artworks";
import { formatUsd, BASE_FEE_CENTS, EXTRA_IMAGE_CENTS, INCLUDED_IMAGES } from "@/lib/pricing";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "International Art Showcase — Juried Online Art Exhibitions" },
      { name: "description", content: "Submit your work to our juried art competition and see this year's winner." },
      { property: "og:title", content: "International Art Showcase — Juried Online Art Exhibitions" },
      { property: "og:description", content: "Submit your work to our juried art competition and see this year's winner." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const { data } = useQuery({ queryKey: ["exhibition"], queryFn: fetchExhibition });
  const winnerArt = data?.artworks.filter((a) => a.placement === 1) ?? [];
  const winner = winnerArt[0] && data?.submissions.find((s) => s.id === winnerArt[0]?.submission_id);

  const art = winnerArt[0];
  if (winner && art) {
    return (
      <main>
        <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[3fr_2fr] md:items-center">
          {art.url && <img src={art.url} alt={art.title} className="w-full shadow-frame" />}
          <div>
            <p className="eyebrow text-gold">Best of Show</p>
            <h1 className="mt-3 text-6xl leading-none">{winner.artist_name}</h1>
            <p className="mt-6 font-serif text-2xl italic">{art.title}{art.year ? `, ${art.year}` : ""}</p>
            <p className="mt-1 text-sm text-muted-foreground">{art.media} · {art.dimensions}</p>
            <p className="mt-8 whitespace-pre-line text-muted-foreground">{winner.artist_statement}</p>
            <h2 className="mt-8 text-xl">Biography</h2>
            <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{winner.biography}</p>
            <Button asChild className="mt-10"><Link to="/exhibition">Visit the online gallery</Link></Button>
          </div>
        </section>
        <Mission />
      </main>
    );
  }

  return (
    <main>
      <section className="relative">
        <img src={hero} alt="Empty gallery space" width={1600} height={912} className="h-[70vh] w-full object-cover" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-6xl px-6 pb-14">
            <div className="max-w-xl bg-background/90 p-8 backdrop-blur">
              <p className="eyebrow">Call for artists</p>
              <h1 className="mt-3 text-5xl leading-tight">International Art Showcase</h1>
              <p className="mt-4 text-muted-foreground">
                Entry is {formatUsd(BASE_FEE_CENTS)} for up to {INCLUDED_IMAGES} works, {formatUsd(EXTRA_IMAGE_CENTS)} for each additional image.
              </p>
              <div className="mt-6 flex gap-3">
                <Button asChild><Link to="/submit">Submit your work</Link></Button>
                <Button asChild variant="outline"><Link to="/exhibition">Online Gallery</Link></Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Mission />
    </main>
  );
}

function Mission() {
  const items = [
    { t: "Our Mission", d: "We empower emerging and established artists by helping them gain recognition before a global audience." },
    { t: "Online Gallery", d: "Our juried online exhibitions feature only the very best works submitted to our open-competition calls." },
    { t: "Featured Artists", d: "Best of Show and Merit Award winners receive extra exposure on our Featured Artists page." },
  ];
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-12 md:grid-cols-3">
        {items.map((i) => (
          <div key={i.t} className="border-t border-border pt-6">
            <h2 className="text-3xl">{i.t}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{i.d}</p>
          </div>
        ))}
      </div>
      <p className="mt-16 max-w-3xl font-serif text-2xl italic">
        IAS connects artists with art lovers — we list each artist's contact details and take no sales commission.
      </p>
    </section>
  );
}
