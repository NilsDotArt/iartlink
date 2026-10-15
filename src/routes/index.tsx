import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import hero from "@/assets/gallery-hero.jpg";
import { Reveal, Countdown } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { fetchExhibition } from "@/lib/artworks";
import { formatUsd, BASE_FEE_CENTS, EXTRA_IMAGE_CENTS, INCLUDED_IMAGES } from "@/lib/pricing";
import { StudioSection } from "@/components/StudioSection";
import { FeaturedArtistSection } from "@/components/FeaturedArtistSection";
import { SiteHeader } from "@/components/SiteHeader";
import { SectionNav } from "@/components/SectionNav";
import { currentFeaturedArtist } from "@/lib/editorial-artists";
import { ForCollectors } from "@/components/ForCollectors";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "International Art Showcase — Juried Online Art Exhibitions" },
      { name: "description", content: "Discover and collect original work by emerging artists — buy directly, no commission — or submit your work to our juried shows." },
      { property: "og:title", content: "International Art Showcase — Juried Online Art Exhibitions" },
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
  const { data } = useQuery({ queryKey: ["exhibition"], queryFn: fetchExhibition });
  const winnerArt = data?.artworks.filter((a) => a.placement === 1) ?? [];
  const winner = winnerArt[0] && data?.submissions.find((s) => s.id === winnerArt[0]?.submission_id);

  const art = winnerArt[0];
  if (winner && art) {
    return (
      <main>
        <div className="home-opening" data-section-anchor>
        <SiteHeader />
        <section className="mx-auto grid w-full max-w-6xl gap-12 px-6 py-16 md:grid-cols-[3fr_2fr] md:items-center">
          {art.url && <img src={art.url} alt={art.title} className="w-full shadow-frame" />}
          <div>
            <p className="eyebrow text-gold">Best of Show</p>
            <h1 className="mt-3 text-6xl leading-none">{winner.artist_name}</h1>
            <p className="mt-6 font-serif text-2xl italic">{art.title}{art.year ? `, ${art.year}` : ""}</p>
            <p className="mt-1 text-sm text-muted-foreground">{art.media} · {art.dimensions}</p>
            <p className="mt-8 whitespace-pre-line text-muted-foreground">{winner.artist_statement}</p>
            <h2 className="mt-8 text-xl">Biography</h2>
            <p className="mt-2 whitespace-pre-line text-sm text-muted-foreground">{winner.biography}</p>
            <Button asChild className="btn-cta btn-cta-on-white mt-10"><Link to="/exhibition">Visit the online gallery</Link></Button>
          </div>
        </section>
        <AwardsMarquee />
        </div>
        <div data-section-anchor><FeaturedArtistSection /></div>
        <div data-section-anchor><ForCollectors /></div>
        <section className="home-studio-chapter" data-section-anchor>
          <Mission />
          <StudioSection />
        </section>
         <div data-section-anchor><CurrentCall /></div>
         <div data-section-anchor><Agreement /></div>
         <SectionNav />
      </main>
    );
  }

  return (
    <main>
      <div className="home-opening" data-section-anchor>
      <SiteHeader />
      <Hero />
      <AwardsMarquee />
      </div>
      <div data-section-anchor><FeaturedArtistSection /></div>
        <div data-section-anchor><ForCollectors /></div>
      <section className="home-studio-chapter" data-section-anchor>
        <Mission />
        <StudioSection />
      </section>
      <div data-section-anchor><CurrentCall /></div>
      <div data-section-anchor><Agreement /></div>
      <SectionNav />
    </main>
  );
}

// Placeholder deadline until the real one is provided.
const DEADLINE = new Date("2026-11-30T23:59:59Z");

function Hero() {
  return (
    <section className="home-hero relative overflow-hidden">
      <img
        src={hero}
        alt="Empty gallery space"
        width={1600}
        height={912}
        className="home-hero-image absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 hidden bg-gradient-to-t from-background via-transparent to-transparent md:block" />
      <div className="home-hero-layout relative h-full">
        <p className="home-hero-label font-medium uppercase text-gold-ink">Where art lovers &amp; artists connect</p>
        <div className="home-hero-content">
          <h1 className="home-hero-title animate-rise" style={{ animationDelay: "120ms" }}>
            International <em className="italic">Art</em> Showcase
          </h1>
          <p className="animate-rise mt-6 text-lg text-gold-ink" style={{ animationDelay: "240ms" }}>
            Our juried exhibitions give artists international exposure — and art lovers exciting work by emerging artists.
          </p>
        </div>
        <div className="home-hero-submit animate-rise" style={{ animationDelay: "360ms" }}>
          <div className="flex flex-wrap gap-3"><Button asChild size="lg" className="btn-cta"><Link to="/submit">Submit your work</Link></Button><Button asChild size="lg" className="btn-cta"><Link to="/exhibition">Explore the gallery</Link></Button></div>
        </div>
      </div>
    </section>
  );
}

function AwardsMarquee() {
   const words = ["Best of Show", "Discover Emerging Artists", "Merit Awards", "Collect with Confidence", "No Sales Commission", "New Work Every Two Weeks"];
  const row = [...words, ...words];
  return (
    <div className="overflow-hidden border-y border-border bg-background py-5">
      <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-serif text-3xl italic">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-12">{w}<span aria-hidden="true" className="size-3 shrink-0 bg-gold" /></span>
        ))}
      </div>
    </div>
  );
}

function CurrentCall() {
  return (
    <section className="home-chapter bg-foreground py-20 text-background md:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-2 md:items-center">
        <div>
          <p className="section-label section-label-inverse">Now accepting entries</p>
          <h2 className="section-heading mt-3">Contemporary Abstraction</h2>
          <p className="mt-6 opacity-70">
            IAS organizes juried online art shows every two weeks. Each exhibition features only the very best
            artworks submitted in response to our open-competition calls.
          </p>
          <p className="mt-4 opacity-70">
            Entry is {formatUsd(BASE_FEE_CENTS)} for up to {INCLUDED_IMAGES} works, {formatUsd(EXTRA_IMAGE_CENTS)} for each additional image.
          </p>
          <Button asChild className="btn-cta mt-8"><Link to="/submit">Apply now</Link></Button>
        </div>
        <div>
          <p className="eyebrow mb-4 opacity-70">Submission deadline</p>
          <Reveal><Countdown to={DEADLINE} /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Agreement() {
  const terms = [
    "The exhibition is a juried competition — not all work submitted will be selected into the show.",
    "If selected, IAS may use images of your submitted artwork on its website and for promotional purposes.",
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
              <span className="font-serif text-3xl italic text-gold">{String(i + 1).padStart(2, "0")}</span>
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
    { t: "Our Mission", d: "We empower emerging and established artists by helping them gain recognition before a global audience." },
    { t: "Online Gallery", d: "Our juried online exhibitions feature only the very best works submitted to our open-competition calls." },
    { t: "Featured Artists", d: "Best of Show and Merit Award winners receive extra exposure on our Featured Artists page." },
  ];
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10 md:py-12">
      <div className="grid gap-12 md:grid-cols-3">
        {items.map((i, n) => (
          <Reveal key={i.t} delay={n * 120} className="border-t border-border pt-6">
            <h2 className="section-heading">{i.t}</h2>
            <p className="mt-3 text-sm text-muted-foreground">{i.d}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
