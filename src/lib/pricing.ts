// Entry fee: $20 covers up to 3 images; each additional image is $5.
export const BASE_FEE_CENTS = 2000;
export const INCLUDED_IMAGES = 3;
export const EXTRA_IMAGE_CENTS = 500;

export function submissionPriceCents(imageCount: number): number {
  if (imageCount <= 0) return 0;
  return BASE_FEE_CENTS + Math.max(0, imageCount - INCLUDED_IMAGES) * EXTRA_IMAGE_CENTS;
}

export function formatUsd(cents: number): string {
  return `$${(cents / 100).toFixed(2).replace(/\.00$/, "")}`;
}
