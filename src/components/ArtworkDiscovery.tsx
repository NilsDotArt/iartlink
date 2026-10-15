import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { MEDIUM_CATEGORIES } from "@/lib/art-categories";
import { fetchExhibition } from "@/lib/artworks";
import { fetchMarketplace } from "@/lib/portfolio";
import painting from "@/assets/category-painting.jpg";
import drawing from "@/assets/category-drawing.jpg";
import photography from "@/assets/category-photography.jpg";
import printmaking from "@/assets/category-printmaking.jpg";
import sculpture from "@/assets/category-sculpture.jpg";
import mixedMedia from "@/assets/category-mixed-media.jpg";
import digital from "@/assets/category-digital.jpg";
import textile from "@/assets/category-textile.jpg";
import other from "@/assets/category-other.jpg";

const previews = [painting, drawing, photography, printmaking, sculpture, mixedMedia, digital, textile, other];

export function ArtworkDiscovery() {
  const { data: exhibition } = useQuery({ queryKey: ["exhibition"], queryFn: fetchExhibition });
  const { data: marketplace } = useQuery({ queryKey: ["marketplace"], queryFn: fetchMarketplace });
  return <section aria-labelledby="discovery-title" className="flex flex-col justify-center px-6 py-10 md:py-12">
    <div className="mx-auto w-full max-w-6xl">
      <p className="section-label">Where art lovers &amp; artists connect</p>
      <h1 id="discovery-title" className="mt-3 text-4xl leading-tight md:text-5xl">International <em>Art</em> Showcase</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Discover exciting work by emerging artists. Find the piece that speaks to you — and connect directly with its creator.</p>
      <div className="mt-8 grid grid-cols-3 gap-x-4 gap-y-6 md:grid-cols-5 lg:grid-cols-9">
        {MEDIUM_CATEGORIES.map((category, index) => {
          const entry = exhibition?.artworks.find((work) => work.medium_category === category && work.url);
          const portfolio = marketplace?.works.find((work) => work.medium_category === category && work.url);
          const work = entry ?? portfolio;
          return <Link key={category} to="/artists" search={{ category }} className="group block min-w-0">
            <figure>
              <div className="aspect-[3/4] overflow-hidden bg-muted">
                <img src={work?.url ?? previews[index]} alt={work ? work.title : `${category} — illustrative category preview`} width={506} height={506} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
              </div>
              <figcaption className="mt-3 text-sm font-medium leading-snug group-hover:text-gold-ink">{category}<span className="mt-1 block text-xs font-normal text-muted-foreground">{work ? work.title : "Category preview"}</span></figcaption>
            </figure>
          </Link>;
        })}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild size="lg" className="btn-cta"><Link to="/artists">Discover Art</Link></Button>
        <Button asChild size="lg" className="btn-cta"><Link to="/artists" search={{ search: true }}>Search for Art</Link></Button>
        <Button asChild size="lg" className="btn-cta"><Link to="/exhibition">Current Exhibitions</Link></Button>
      </div>
    </div>
  </section>;
}