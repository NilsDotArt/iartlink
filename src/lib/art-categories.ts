export const MEDIUM_CATEGORIES = ["Painting", "Drawing", "Photography", "Printmaking", "Sculpture", "Mixed media", "Digital", "Textile", "Ceramics", "Other"];
export const SUBJECTS = ["Abstract", "Landscape", "Portrait", "Figurative", "Still life", "Nature", "Urban", "Animals", "Other"];
export const STYLES = ["Contemporary", "Abstract", "Expressionism", "Realism", "Minimalism", "Impressionism", "Pop art", "Surrealism", "Street art", "Other"];
export const SIZE_CLASSES = ["Small (under 16 in)", "Medium (16–40 in)", "Large (40–60 in)", "Oversized (over 60 in)"];
export const ORIENTATIONS = ["Portrait", "Landscape", "Square"];

export type ArtCategories = { medium_category: string; subject: string; style: string; size_class: string; orientation: string };
export const blankCategories = (): ArtCategories => ({ medium_category: "", subject: "", style: "", size_class: "", orientation: "" });

export const CATEGORY_FIELDS: { key: keyof ArtCategories; label: string; options: string[] }[] = [
  { key: "medium_category", label: "Medium category", options: MEDIUM_CATEGORIES },
  { key: "subject", label: "Subject", options: SUBJECTS },
  { key: "style", label: "Style", options: STYLES },
  { key: "size_class", label: "Size", options: SIZE_CLASSES },
  { key: "orientation", label: "Orientation", options: ORIENTATIONS },
];
