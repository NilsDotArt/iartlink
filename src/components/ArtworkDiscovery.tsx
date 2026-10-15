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
import ceramics from "@/assets/category-ceramics.jpg";

const previews: Record<string, string> = { Painting: painting, Drawing: drawing, Photography: photography, Printmaking: printmaking, Sculpture: sculpture, "Mixed media": mixedMedia, Digital: digital, Textile: textile, Ceramics: ceramics, Other: other };

export function ArtworkDiscovery() {
  const { data: exhibition } = useQuery({ queryKey: ["exhibition"], queryFn: fetchExhibition });
  const { data: marketplace } = useQuery({ queryKey: ["marketplace"], queryFn: fetchMarketplace });
  return <section aria-labelledby="discovery-title" className="home-chapter px-6 py-12 md:py-16">
    <div className="mx-auto w-full max-w-[1440px]">
      <p className="section-label">For art lovers &amp; collectors</p>
      <h2 id="discovery-title" className="section-heading mt-3">Find art that speaks to you</h2>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">Discover exciting work by emerging artists. Find the piece that speaks to you — and connect directly with its creator.</p>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6 lg:gap-y-8">
        {MEDIUM_CATEGORIES.map((category) => {
          const entry = exhibition?.artworks.find((work) => work.medium_category === category && work.url);
          const portfolio = marketplace?.works.find((work) => work.medium_category === category && work.url);
          const work = entry ?? portfolio;
          return <Link key={category} to="/artists" search={{ category }} className="group block min-w-0">
            <figure>
              <div className="aspect-[3/4] overflow-hidden bg-muted">
                <img src={work?.url ?? previews[category]} alt={work ? work.title : `${category} — illustrative category preview`} loading="lazy" width={768} height={1024} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transition-none" />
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