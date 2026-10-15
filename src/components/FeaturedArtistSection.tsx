import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion";
import { currentFeaturedArtist, featuredCopy, featuredIntro } from "@/lib/editorial-artists";

export function FeaturedArtistSection() {
  const preview = currentFeaturedArtist.works.slice(0, 3);
  return <section className="home-chapter border-t border-border bg-paper-white py-20 md:py-24">
    <div className="mx-auto w-full max-w-6xl px-6">
      <Reveal>
        <p className="section-label">Featured Artist</p>
        <h2 className="section-heading mt-3">Art that inspires us.</h2>
        <p className="mt-6 max-w-3xl font-serif text-2xl italic">{featuredIntro}</p>
        <p className="mt-4 max-w-3xl text-muted-foreground">{featuredCopy}</p>
      </Reveal>
      <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
        <div><p className="eyebrow">Current Featured Artist</p><h3 className="mt-2 text-4xl">{currentFeaturedArtist.name}</h3></div>
        <Button asChild className="btn-cta btn-cta-on-white"><Link to="/featured-artists">More Artists <ArrowRight className="ml-2 size-4" /></Link></Button>
      </div>
      <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {preview.map((work, index) => <Reveal key={work.id} delay={index * 100}>
          <Link to="/featured-artists" aria-label={`View ${currentFeaturedArtist.name} — ${work.title}`} className="group block aspect-[4/5] overflow-hidden bg-muted">
            <img src={work.url} alt={`${currentFeaturedArtist.name} — ${work.title}`} loading="lazy" className="h-full w-full object-contain transition-transform duration-700 motion-safe:group-hover:scale-105" />
          </Link>
        </Reveal>)}
      </div>
    </div>
  </section>;
}