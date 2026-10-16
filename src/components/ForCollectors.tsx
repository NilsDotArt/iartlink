import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/motion";

const points = [
  { t: "Discover early", d: "Find emerging artists before the wider market does — every work is selected by our jury." },
  { t: "Buy direct", d: "Contact the artist directly. iArtLink takes no sales commission, so your money goes to the artist." },
  { t: "Browse your way", d: "Filter the gallery by price range, medium and collection to find work that fits your space." },
];

export function ForCollectors() {
  return (
    <section className="home-chapter mx-auto w-full max-w-6xl px-6 py-20 md:py-24">
      <Reveal>
        <p className="section-label">For art lovers & collectors</p>
        <h2 className="section-heading mt-3">Discover emerging artists before the market does</h2>
      </Reveal>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {points.map((p, i) => (
          <Reveal key={p.t} delay={i * 80}>
            <div className="border-t border-border pt-5">
              <span className="font-serif text-3xl font-light text-gold">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-serif text-2xl">{p.t}</h3>
              <p className="mt-2 text-muted-foreground">{p.d}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <div className="mt-12 flex flex-wrap gap-3">
        <Button asChild size="lg" className="btn-cta"><Link to="/exhibition">Explore the gallery</Link></Button>
        <Button asChild size="lg" className="btn-cta"><Link to="/artists">Browse artist portfolios</Link></Button>
        <Button asChild size="lg" className="btn-cta"><Link to="/collectors">Why collect emerging art</Link></Button>
      </div>
    </section>
  );
}
