export type FeaturedWork = {
  id: string;
  title: string;
  url?: string | undefined;
  year?: number | null | undefined;
  media?: string | undefined;
  dimensions?: string | undefined;
};

export type ArtistFeature = {
  id: string;
  name: string;
  statement: string;
  biography: string;
  contact?: string | undefined;
  website?: string | undefined;
  works: FeaturedWork[];
};