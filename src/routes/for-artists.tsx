import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { BASE_FEE_CENTS, EXTRA_IMAGE_CENTS, INCLUDED_IMAGES, formatUsd } from "@/lib/pricing";

export const Route = createFileRoute("/for-artists")({
  head: () => ({ meta: [
    { title: "For Artists — International Art Showcase" },
    { name: "description", content: "Apply for a juried artist portfolio or enter our bi-weekly exhibitions. Connect your work with art lovers and collectors worldwide." },
    { property: "og:title", content: "For Artists — International Art Showcase" },
    { property: "og:description", content: "Juried portfolios and bi-weekly exhibitions for emerging and established artists." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ] }),
  component: ForArtists,
});

function ForArtists() {
  return <main className="mx-auto max-w-6xl px-6 py-20">
    <p className="section-label">For Artists</p>
    <h1 className="section-heading mt-3">Bring your work to a wider audience.</h1>
    <p className="mt-6 max-w-2xl text-lg text-muted-foreground">Connect with art lovers and collectors through a gallery that values quality, individuality and the artist behind every work.</p>
    <div className="mt-16 grid gap-12 md:grid-cols-2">
      <section className="border-t border-border pt-6">
        <h2 className="text-3xl">Your artist portfolio</h2>
        <p className="mt-4 text-muted-foreground">Apply for a jury-approved portfolio without entering an exhibition. Share your story, showcase your work and let collectors contact you directly. IAS takes no sales commission.</p>
        <Button asChild size="lg" className="btn-cta mt-8"><Link to="/portfolio">Create your portfolio</Link></Button>
      </section>
      <section className="border-t border-border pt-6">
        <h2 className="text-3xl">Juried exhibitions</h2>
        <p className="mt-4 text-muted-foreground">Our open competitions run every two weeks. Selected work joins the group show; Best of Show and Merit Awards receive additional recognition.</p>
        <p className="mt-4 text-muted-foreground">Entry is {formatUsd(BASE_FEE_CENTS)} for up to {INCLUDED_IMAGES} images, plus {formatUsd(EXTRA_IMAGE_CENTS)} per additional image.</p>
        <Button asChild size="lg" className="btn-cta mt-8"><Link to="/submit">Submit your work</Link></Button>
      </section>
    </div>
    <section className="mt-16 border-t border-border pt-8"><h2 className="section-heading">Grow your portfolio.</h2><p className="mt-5 max-w-2xl text-muted-foreground">Start with five artworks for free. Membership gives your practice more room: curated collections, visitor insights and studio tools, while every public portfolio remains jury-reviewed.</p><Button asChild className="btn-cta mt-6"><Link to="/artist-membership">Explore artist memberships</Link></Button></section>
  </main>;
}