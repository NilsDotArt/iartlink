import studio from "@/assets/artist-studio.jpg.asset.json";
import { Reveal, useParallax } from "@/components/motion";

export function StudioSection() {
  const { ref, y } = useParallax(0.1);
  return <section ref={ref} className="relative overflow-hidden bg-foreground text-background">
    <img src={studio.url} alt="An artist seated in his studio, looking toward the viewer" className="h-80 w-full object-cover object-[60%_30%] md:absolute md:inset-0 md:h-full" style={{ transform: `translateY(${y}px) scale(1.04)` }} />
    <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-foreground/90 via-foreground/40 to-transparent md:block" />
    <div className="relative mx-auto flex max-w-6xl items-center px-6 py-16 md:min-h-[660px] md:py-24">
      <Reveal className="max-w-lg">
        <p className="text-sm font-medium uppercase text-gold">For the love of art</p>
        <h2 className="mt-4 text-5xl leading-tight md:text-6xl">IAS connects artists with art lovers.</h2>
        <p className="mt-7 text-lg leading-relaxed">By listing the artist’s contact information along with each work we exhibit or feature, we direct prospective buyers straight to the artist’s website.</p>
        <p className="mt-5 text-lg leading-relaxed">Unlike commercial galleries, we do not take any sales commission. We truly mean to empower artists!</p>
      </Reveal>
    </div>
  </section>;
}