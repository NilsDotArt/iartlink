import studio from "@/assets/artist-studio.jpg.asset.json";
import { Reveal } from "@/components/motion";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function StudioSection() {
  return <div className="home-studio-photo relative mx-auto w-full max-w-6xl overflow-hidden bg-foreground text-background">
    <img src={studio.url} alt="An artist seated in his studio, looking toward the viewer" className="aspect-video w-full object-cover object-top md:absolute md:inset-0 md:h-full" />
    <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-foreground/90 via-foreground/40 to-transparent md:block" />
    <div className="relative mx-auto flex h-full max-w-6xl items-center px-6 py-16 md:py-20">
      <Reveal className="max-w-lg">
        <p className="section-label section-label-inverse">For the love of art</p>
        <h2 className="section-heading mt-3">Great art. Real connections.</h2>
        <p className="mt-7 text-lg leading-relaxed">Meet the artists behind the work you love. Our exhibitions and approved portfolios bring emerging and established artists together with curious art lovers and collectors.</p>
        <p className="mt-5 text-lg leading-relaxed">Connect directly with the artist to ask about a work or make it yours. We take no sales commission — supporting artists and making collecting more personal.</p>
        <div className="mt-8 flex flex-wrap gap-3"><Button asChild size="lg" className="btn-cta"><Link to="/collectors">Explore the gallery</Link></Button><Button asChild size="lg" className="btn-cta"><Link to="/artists">Browse artist portfolios</Link></Button></div>
      </Reveal>
    </div>
  </div>;
}