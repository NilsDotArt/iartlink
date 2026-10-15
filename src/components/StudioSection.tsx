import studio from "@/assets/artist-studio.jpg.asset.json";
import { Reveal } from "@/components/motion";

export function StudioSection() {
  return <section className="relative overflow-hidden bg-foreground text-background">
    <img src={studio.url} alt="An artist seated in his studio, looking toward the viewer" className="aspect-video w-full object-cover object-top md:absolute md:inset-0 md:h-full" />
    <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-foreground/90 via-foreground/40 to-transparent md:block" />
    <div className="relative mx-auto flex max-w-6xl items-center px-6 py-16 md:min-h-[880px] md:py-24">
      <Reveal className="max-w-lg">
        <p className="section-label section-label-inverse">For the love of art</p>
        <h2 className="section-heading mt-3">IAS connects artists with art lovers.</h2>
        <p className="mt-7 text-lg leading-relaxed">By listing the artist’s contact information along with each work we exhibit or feature, we direct prospective buyers straight to the artist’s website.</p>
        <p className="mt-5 text-lg leading-relaxed">Unlike commercial galleries, we do not take any sales commission. We truly mean to empower artists!</p>
      </Reveal>
    </div>
  </section>;
}