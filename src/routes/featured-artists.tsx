import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchExhibition, placementLabel } from "@/lib/artworks";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArtistContact, ArtistLightbox } from "@/components/ArtistLightbox";
import { currentFeaturedArtist, pastFeaturedArtists, featuredCopy } from "@/lib/editorial-artists";
import type { ArtistFeature } from "@/lib/artist-features";

export const Route = createFileRoute("/featured-artists")({
  head: () => ({
    meta: [
      { title: "Featured Artists — International Art Showcase" },
       { name: "description", content: "Discover Ryan Hewett, our current featured artist, and explore artist collections and juried exhibition winners." },
      { property: "og:title", content: "Featured Artists — International Art Showcase" },
       { property: "og:description", content: "Discover Ryan Hewett, our current featured artist, and explore artist collections and juried exhibition winners." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      ...(currentFeaturedArtist.works[0]?.url?.startsWith("https://") ? [
        { property: "og:image", content: currentFeaturedArtist.works[0].url },
        { name: "twitter:image", content: currentFeaturedArtist.works[0].url },
      ] : []),
    ],
  }),
  component: Featured,
});

const tone = (p: number) => (p === 1 ? "text-gold" : p === 2 ? "text-silver" : "text-bronze");

function Featured() {
  const { data, isLoading } = useQuery({ queryKey: ["exhibition"], queryFn: fetchExhibition });
   const [selectedArtist, setSelectedArtist] = useState<ArtistFeature | null>(null);
   const winners = (data?.artworks ?? []).filter((a) => a.placement).sort((a, b) => (a.placement ?? 0) - (b.placement ?? 0));
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="eyebrow">Featured Artists</p>
       <h1 className="mt-2 text-6xl">Featured Artists</h1>
       <p className="mt-6 max-w-3xl text-muted-foreground">{featuredCopy}</p>
       <section className="mt-16 border-t border-border pt-10">
         <p className="eyebrow">Current Featured Artist</p>
         <h2 className="mt-3 text-5xl">{currentFeaturedArtist.name}</h2>
         <ArtistContact artist={currentFeaturedArtist} />
         <div className="mt-8 grid gap-6 sm:grid-cols-3">
           {currentFeaturedArtist.works.slice(0, 3).map((work) => <Button key={work.id} variant="ghost" className="h-auto w-full flex-col items-stretch gap-0 p-0 hover:bg-transparent" aria-label={`Open ${currentFeaturedArtist.name} gallery — ${work.title}`} onClick={() => setSelectedArtist(currentFeaturedArtist)}>
             <img src={work.url} alt={work.title} className="aspect-[4/5] w-full bg-muted object-contain" />
             <span className="mt-3 flex items-center justify-between text-left font-serif text-xl italic">{work.title}<ArrowUpRight className="size-4" /></span>
           </Button>)}
         </div>
       </section>
       <section className="mt-20 border-t border-border pt-10">
         <p className="eyebrow">The archive</p>
         <h2 className="mt-3 text-4xl">Past Featured Artists</h2>
         {pastFeaturedArtists.length === 0 && <p className="mt-5 text-muted-foreground">Past featured artists will appear here as the collection grows.</p>}
         <div className="mt-8 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
           {pastFeaturedArtists.map((artist) => <Button key={artist.id} variant="ghost" className="h-auto flex-col items-stretch gap-0 p-0 hover:bg-transparent" onClick={() => setSelectedArtist(artist)} aria-label={`Open ${artist.name} gallery`}>
             <img src={artist.works[0]?.url} alt={`Art by ${artist.name}`} loading="lazy" className="aspect-[4/5] w-full bg-muted object-contain" />
             <span className="mt-3 flex items-center justify-between font-serif text-2xl">{artist.name}<ArrowUpRight className="size-4" /></span>
           </Button>)}
         </div>
       </section>
       <section className="mt-20 border-t border-border pt-10">
       <h2 className="text-4xl">Award winners</h2>
      {isLoading && <p className="mt-10 text-muted-foreground">Loading…</p>}
      {!isLoading && winners.length === 0 && <p className="mt-10 text-muted-foreground">Winners will be announced once the jury has decided.</p>}
      <div className="mt-16 space-y-20">
        {winners.map((w) => {
           const s = data?.submissions.find((x) => x.id === w.submission_id);
          return (
            <section key={w.id} className="grid gap-10 border-t border-border pt-10 md:grid-cols-[3fr_2fr]">
              {w.url && <img src={w.url} alt={w.title} loading="lazy" className="w-full shadow-frame" />}
              <div>
                 <p className={`eyebrow ${tone(w.placement ?? 0)}`}>{placementLabel(w.placement)}</p>
                <h2 className="mt-2 text-4xl">{s?.artist_name}</h2>
                <p className="mt-4 font-serif text-xl italic">{w.title}{w.year ? `, ${w.year}` : ""}</p>
                <p className="text-xs text-muted-foreground">{w.media} · {w.dimensions}</p>
                <p className="mt-6 whitespace-pre-line text-sm text-muted-foreground">{s?.artist_statement}</p>
              </div>
            </section>
          );
        })}
      </div>
       </section>
       {selectedArtist && <ArtistLightbox artist={selectedArtist} open onOpenChange={(open) => { if (!open) setSelectedArtist(null); }} />}
    </main>
  );
}
