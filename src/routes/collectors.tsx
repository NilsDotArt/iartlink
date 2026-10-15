import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/collectors")({
  head: () => ({
    meta: [
      { title: "For Collectors — International Art Showcase" },
      { name: "description", content: "Why collect emerging art, and how to buy original work directly from IAS artists without commission." },
      { property: "og:title", content: "For Collectors — International Art Showcase" },
      { property: "og:description", content: "Why collect emerging art, and how to buy original work directly from IAS artists." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Collectors,
});

const reasons = [
  ["Live with original work", "An original piece carries the hand and intention of its maker in a way no print can."],
  ["Support artists directly", "Buying early in an artist's career makes a real difference to their practice."],
  ["Juried quality", "Every work in our gallery has been selected by our jury from open-competition entries."],
  ["Accessible prices", "Emerging artists often price their work far below established names — browse by price range."],
];
const steps = [
  ["Browse", "Explore the gallery and filter by price, medium or collection."],
  ["Inquire", "Click “Inquire about this work” and we put you in touch with the artist."],
  ["Buy direct", "Agree price and shipping with the artist. IAS takes no commission."],
];

function Collectors() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="section-label">For art lovers & collectors</p>
      <h1 className="section-heading mt-3">Why collect emerging art</h1>
      <div className="mt-12 grid gap-10 md:grid-cols-2">
        {reasons.map(([t, d]) => (
          <div key={t} className="border-t border-border pt-5">
            <h2 className="font-serif text-2xl">{t}</h2>
            <p className="mt-2 text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
      <p className="section-label mt-24">How buying works</p>
      <h2 className="section-heading mt-3">Three simple steps</h2>
      <div className="mt-12 grid gap-10 md:grid-cols-3">
        {steps.map(([t, d], i) => (
          <div key={t} className="border-t border-border pt-5">
            <span className="font-serif text-3xl italic text-gold">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-3 font-serif text-2xl">{t}</h3>
            <p className="mt-2 text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
      <Button asChild size="lg" className="btn-cta btn-cta-on-white mt-14"><Link to="/exhibition">Explore the gallery</Link></Button>
      <section className="mt-20 border-t border-border pt-10"><p className="section-label">Your personal gallery</p><h2 className="section-heading mt-3">Become the curator.</h2><p className="mt-6 max-w-2xl text-muted-foreground">Save the work that speaks to you. Build an exhibition around a mood, a story or a space. With Collector membership, share your selections and keep discovering new work through saved searches.</p><div className="mt-6 flex flex-wrap gap-3"><Button asChild className="btn-cta"><Link to="/my-galleries">Curate my gallery</Link></Button><Button asChild className="btn-cta"><Link to="/collector-membership">Collector memberships</Link></Button></div></section>
    </main>
  );
}
