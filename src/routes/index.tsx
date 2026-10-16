import { Fragment } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { ExhibitionCalls, exhibitionCallsOptions } from "@/components/ExhibitionCalls";
import { StudioSection } from "@/components/StudioSection";
import { FeaturedArtistSection } from "@/components/FeaturedArtistSection";
import { SiteHeader } from "@/components/SiteHeader";
import { SectionNav } from "@/components/SectionNav";
import { currentFeaturedArtist } from "@/lib/editorial-artists";
import { ForCollectors } from "@/components/ForCollectors";
import { ArtworkDiscovery } from "@/components/ArtworkDiscovery";
import hero from "@/assets/gallery-hero.jpg";

export const Route = createFileRoute("/")({
  loader: ({ context }) => context.queryClient.ensureQueryData(exhibitionCallsOptions),
  head: () => ({
    meta: [
      { title: "iArtLink — Art Connects · Discover & Collect Emerging Art" },
      { name: "description", content: "Discover and collect original work by emerging artists — buy directly, no commission — or submit your work to our juried shows." },
      { property: "og:title", content: "iArtLink — Art Connects · Discover & Collect Emerging Art" },
      { property: "og:description", content: "Discover and collect original work by emerging artists — buy directly, no commission — or submit your work to our juried shows." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      ...(currentFeaturedArtist.works[0]?.url?.startsWith("https://") ? [
        { property: "og:image", content: currentFeaturedArtist.works[0].url },
        { name: "twitter:image", content: currentFeaturedArtist.works[0].url },
      ] : []),
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <div className="home-opening" data-section-anchor>
        <SiteHeader />
        <Hero />
        <AwardsMarquee />
      </div>
      <div data-section-anchor><ArtworkDiscovery /></div>
      <div data-section-anchor><FeaturedArtistSection /></div>
      <div data-section-anchor><ForCollectors /></div>
      <section className="home-studio-chapter" data-section-anchor>
        <Mission />
        <StudioSection />
      </section>
      <ExhibitionCalls />
      <div data-section-anchor><Agreement /></div>
      <SectionNav />
    </main>
  );
}

function Hero() {
  return (
    <section className="home-hero relative overflow-hidden">
      <img src={hero} alt="Gallery interior with contemporary paintings" width={1600} height={912} fetchPriority="high" className="home-hero-image absolute inset-0 h-full w-full object-cover" />
      <div className="home-hero-layout relative h-full">
        <p className="home-hero-label font-medium uppercase text-gold-ink">Where art lovers &amp; artists connect</p>
        <div className="home-hero-content">
          <h1 className="sr-only">iArtLink — Art connects</h1>
          <p className="animate-rise text-2xl font-light uppercase tracking-[0.2em] text-gold-ink">Welcome</p>
          <p className="animate-rise mt-5 text-base leading-relaxed text-gold-ink">iArtLink brings art lovers and artists into the same conversation. Discover original work by emerging and established artists, meet the people who made it, and purchase from them directly. We don't take a sales commission. Every purchase supports the artist directly 100%.</p>
          <div className="home-hero-submit animate-rise">
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="btn-cta"><Link to="/collectors">For Collectors</Link></Button>
              <Button asChild size="lg" className="btn-cta"><Link to="/for-artists">For Artists</Link></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AwardsMarquee() {
  const outlets: { name: string; cls: string }[] = [
    { name: "Art in America", cls: "font-light italic tracking-wide" },
    { name: "NBC NEWS", cls: "font-extrabold tracking-tight" },
    { name: "ARTFORUM", cls: "font-bold tracking-[0.25em]" },
    { name: "ovation", cls: "font-extrabold lowercase" },
    { name: "frieze", cls: "font-bold lowercase tracking-tight" },
    { name: "BBC ONE", cls: "font-extrabold tracking-[0.15em]" },
    { name: "ARTnews", cls: "font-black tracking-tight" },
    { name: "CBS NEWS", cls: "font-bold tracking-wide" },
    { name: "ArtReview", cls: "font-light tracking-tight" },
    { name: "JUXTAPOZ", cls: "font-black italic" },
    { name: "PBS", cls: "font-black tracking-[0.1em]" },
    { name: "APERTURE", cls: "font-light tracking-[0.3em]" },
  ];
  const row = [...outlets, ...outlets];
  return (
    <div className="overflow-hidden border-y border-border bg-background py-5" aria-label="As featured in">
      <div className="animate-marquee flex w-max items-center gap-14 whitespace-nowrap text-2xl text-foreground/70">
        {row.map((o, i) => (
          <Fragment key={i}>
            <span aria-hidden className="h-8 w-[3px] shrink-0 rounded-full bg-gold" />
            <span className={o.cls} aria-hidden={i >= outlets.length}>{o.name}</span>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function Agreement() {
  const terms = [
    "The exhibition is a juried competition — not all work submitted will be selected into the show.",
    "If selected, iArtLink may use images of your submitted artwork on its website and for promotional purposes.",
    "Artists retain all copyrights of the images they submit.",
    "Each selected work is shown with your name, title, year, dimensions, medium and your website or email, so buyers can contact you directly.",
    "Entry fees are non-refundable.",
  ];
  return (
    <section className="home-chapter mx-auto w-full max-w-6xl px-6 py-20 md:py-24">
      <Reveal><p className="section-label">Before you apply</p><h2 className="section-heading mt-3">The agreement</h2></Reveal>
      <div className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
        {terms.map((t, i) => (
          <Reveal key={i} delay={i * 80}>
            <div className="flex gap-5 border-t border-border pt-5">
              <span className="font-serif text-3xl font-light text-gold">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-muted-foreground">{t}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Mission() {
  const items = [
    { t: "Our Mission", d: "We connect art lovers and collectors with emerging and established artists, helping exceptional work find an appreciative audience." },
    { t: "Online Gallery", d: "Explore original work selected by our jury, discover your next favourite artist and connect directly with the person who made it." },
    { t: "Juried Exhibitions", d: "Each exhibition is built around a common theme and chosen by our jury, bringing together original work by selected artists." },
  ];
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10 md:py-12">
      <div className="grid gap-12 md:grid-cols-3">
        {items.map((i, n) => (
          <Reveal key={i.t} delay={n * 120} className="border-t border-border pt-6">
            <h2 className="section-heading section-heading-tight">{i.t}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{i.d}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
