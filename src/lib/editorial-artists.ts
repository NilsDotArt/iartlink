import type { ArtistFeature } from "./artist-features";
import art01 from "@/assets/ryan-hewett-01.jpg.asset.json";
import art02 from "@/assets/ryan-hewett-02.jpg.asset.json";
import art03 from "@/assets/ryan-hewett-03.jpg.asset.json";
import art04 from "@/assets/ryan-hewett-04.jpg.asset.json";
import art05 from "@/assets/ryan-hewett-05.jpg.asset.json";
import art06 from "@/assets/ryan-hewett-06.jpg.asset.json";
import art07 from "@/assets/ryan-hewett-07.jpg.asset.json";
import art09 from "@/assets/ryan-hewett-09.jpg.asset.json";
import art10 from "@/assets/ryan-hewett-10.jpg.asset.json";
import art11 from "@/assets/ryan-hewett-11.jpg.asset.json";
import art12 from "@/assets/ryan-hewett-12.jpg.asset.json";
import art13 from "@/assets/ryan-hewett-13.jpg.asset.json";
import art14 from "@/assets/ryan-hewett-14.jpg.asset.json";
import art15 from "@/assets/ryan-hewett-15.jpg.asset.json";
import art16 from "@/assets/ryan-hewett-16.jpg.asset.json";
import art17 from "@/assets/ryan-hewett-17.jpg.asset.json";
import art18 from "@/assets/ryan-hewett-18.jpg.asset.json";

export const featuredIntro = "On our Featured Artists page, we highlight some of today’s most talented artists.";
export const featuredCopy = "Here at International Art Showcase, we love art. Each week, we feature an artist whose work inspires us. Our Featured Artists page highlights the ‘Best of Show’ and ‘Merit Award’ winners of our bi-weekly exhibitions. The page also features some of today’s most talented artists.";

// The source provides images and an artist name, but no titles, dates, media,
// dimensions or contact details. Numbered labels are identifiers, not invented titles.
export const currentFeaturedArtist: ArtistFeature = {
  id: "ryan-hewett",
  name: "Ryan Hewett",
  statement: "",
  biography: "",
  works: [art01, art02, art03, art04, art05, art06, art07, art09, art10, art11, art12, art13, art14, art15, art16, art17, art18].map((image, index) => ({
    id: `ryan-hewett-${index + 1}`,
    title: `Artwork ${String(index + 1).padStart(2, "0")}`,
    url: image.url,
  })),
};

// Only verified historical features belong here; the original site lists none.
export const pastFeaturedArtists: ArtistFeature[] = [];