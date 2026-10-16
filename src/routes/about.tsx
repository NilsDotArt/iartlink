import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — iArtLink" },
      { name: "description", content: "iArtLink is a platform for emerging and established artists to exhibit their work to a global audience." },
      { property: "og:title", content: "About — iArtLink" },
      { property: "og:description", content: "iArtLink is a platform for emerging and established artists to exhibit their work to a global audience." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

function About() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <p className="eyebrow">About</p>
      <h1 className="mt-2 text-6xl">Our mission</h1>
      <p className="mt-8 font-serif text-2xl font-light">Our primary mission is to empower artists by helping them to gain recognition.</p>
      <p className="mt-6 text-muted-foreground">
        iArtLink connects art lovers and collectors with emerging and established artists, and is home to the International Art Showcase — our juried exhibitions that give artists a global audience and
        a curated selection of contemporary art.
      </p>
      <p className="mt-4 text-muted-foreground">
        iArtLink connects artists with art lovers. By listing the artist's contact information along with each work we exhibit or
        feature, we direct prospective buyers straight to the artist. Unlike commercial galleries, we do not take any sales
        commission. We truly mean to empower artists!
      </p>
      <Button asChild className="btn-cta btn-cta-on-white mt-10"><Link to="/submit">Call for Artists</Link></Button>
    </main>
  );
}
