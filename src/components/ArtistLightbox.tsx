import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ArtistFeature } from "@/lib/artist-features";

export function ArtistContact({ artist }: { artist: ArtistFeature }) {
  return <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm">
    {artist.contact && <a className="underline underline-offset-4" href={`mailto:${artist.contact}`}>{artist.contact}</a>}
    {artist.website && <a className="inline-flex items-center gap-2 underline underline-offset-4" href={artist.website} target="_blank" rel="noreferrer">Artist website <ExternalLink className="size-3" /></a>}
  </div>;
}

export function ArtistLightbox({ artist, open, onOpenChange }: { artist: ArtistFeature; open: boolean; onOpenChange: (open: boolean) => void }) {
  const [index, setIndex] = useState(0);
  const count = artist.works.length;
  useEffect(() => { setIndex(0); }, [artist.id, open]);
  useEffect(() => {
    if (!open || count < 2) return;
    const navigate = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
        event.preventDefault();
        setIndex((previous) => (previous + (event.key === "ArrowRight" ? 1 : -1) + count) % count);
      }
    };
    window.addEventListener("keydown", navigate);
    return () => window.removeEventListener("keydown", navigate);
  }, [open, count]);
  const work = artist.works[index];
  return <Dialog open={open} onOpenChange={onOpenChange}>
    <DialogContent className="max-h-[94dvh] w-[calc(100%-2rem)] max-w-6xl overflow-y-auto p-5 md:p-8">
      <DialogTitle className="pr-8 font-serif text-3xl font-normal">{artist.name}</DialogTitle>
      <DialogDescription className="sr-only">Artwork gallery for {artist.name}</DialogDescription>
      {work && <div className="grid gap-6 md:grid-cols-[minmax(0,3fr)_minmax(0,1fr)]">
        <div className="flex h-[44dvh] items-center justify-center bg-muted md:h-[65dvh]">
          {work.url ? <img key={work.id} src={work.url} alt={work.title} className="artwork-fade h-full w-full object-contain" /> : <p className="text-muted-foreground">Image unavailable</p>}
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <p className="eyebrow">{index + 1} / {count}</p>
            <h3 className="mt-3 text-3xl italic">{work.title}</h3>
            {work.year && <p className="mt-2 text-sm">{work.year}</p>}
            {work.media && <p className="mt-2 text-sm text-muted-foreground">{work.media}</p>}
            {work.dimensions && <p className="mt-1 text-sm text-muted-foreground">{work.dimensions}</p>}
            <ArtistContact artist={artist} />
          </div>
          {count > 1 && <div className="mt-6 flex gap-3">
            <Button variant="outline" size="icon" aria-label="Previous artwork" title="Previous artwork" onClick={() => setIndex((index + count - 1) % count)}><ArrowLeft /></Button>
            <Button variant="outline" size="icon" aria-label="Next artwork" title="Next artwork" onClick={() => setIndex((index + 1) % count)}><ArrowRight /></Button>
          </div>}
        </div>
      </div>}
    </DialogContent>
  </Dialog>;
}