import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion";
import { currentFeaturedArtist, featuredCopy } from "@/lib/editorial-artists";
import { useQuery } from "@tanstack/react-query";
import { fetchExhibition } from "@/lib/artworks";

export function FeaturedArtistSection() {
  const { data } = useQuery({ queryKey: ["exhibition"], queryFn: fetchExhibition });
  const winnerWork = data?.artworks.find((art) => art.placement === 1);
  const winner = data?.submissions.find((submission) => submission.id === winnerWork?.submission_id);
  const artist = winner && winnerWork?.url ? {
    name: winner.artist_name,
    works: data?.artworks.filter((art) => art.submission_id === winner.id && art.accepted && art.url) ?? [],
  } : currentFeaturedArtist;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const works = artist.works;
  const work = works[index % works.length];
  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(Boolean(entry?.isIntersecting)), { threshold: 0.3 });
    observer.observe(element);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) setPlaying(false);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!playing || !visible || works.length < 2) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((previous) => (previous + 1) % works.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [playing, visible, works.length]);
  function step(direction: number) {
    setPlaying(false);
    setIndex((previous) => (previous + direction + works.length) % works.length);
  }
  return <section className="home-chapter border-t border-border bg-paper-white py-20 md:py-24">
    <div className="mx-auto w-full max-w-6xl px-6">
      <div className="grid items-center gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
      <Reveal>
        <p className="section-label">Featured Artist</p>
        <h2 className="section-heading mt-3">Art that inspires us.</h2>
        <p className="mt-6 text-muted-foreground">{winner && winnerWork?.url ? winner.artist_statement : featuredCopy}</p>
        <p className="eyebrow mt-10">{winner && winnerWork?.url ? "Best of Show" : "Current Featured Artist"}</p>
        <h3 className="mt-2 text-4xl">{artist.name}</h3>
        <Button asChild className="btn-cta btn-cta-on-white mt-8"><Link to="/featured-artists">More Artists <ArrowRight className="ml-2 size-4" /></Link></Button>
      </Reveal>
      <div ref={frame} role="region" aria-roledescription="carousel" aria-label={`${artist.name} artworks`}>
        <div className="featured-slideshow-stage flex items-center justify-center overflow-hidden">
          {work && <img key={work.id} src={work.url} alt={`${artist.name} — ${work.title}`} className="artwork-fade h-full w-full object-contain" />}
        </div>
        <div className="mt-5 flex items-center justify-between gap-4 border-t border-border pt-4">
          <p className="text-sm text-muted-foreground tabular-nums" aria-live={playing ? "off" : "polite"}>{String(index + 1).padStart(2, "0")} / {works.length}</p>
          <div className="flex gap-2">
            <Button variant="outline" size="icon" className="btn-icon-gold" aria-label="Previous featured artwork" title="Previous artwork" onClick={() => step(-1)}><ArrowLeft /></Button>
            <Button variant="outline" size="icon" className="btn-icon-gold" aria-label={playing ? "Pause slideshow" : "Play slideshow"} title={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying((value) => !value)}>{playing ? <Pause /> : <Play />}</Button>
            <Button variant="outline" size="icon" className="btn-icon-gold" aria-label="Next featured artwork" title="Next artwork" onClick={() => step(1)}><ArrowRight /></Button>
          </div>
        </div>
      </div>
      </div>
    </div>
  </section>;
}