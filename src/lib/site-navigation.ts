export const mainNavigation = [
  { label: "Home", to: "/" },
  { label: "For Collectors", to: "/collectors" },
  { label: "For Artists", to: "/for-artists" },
  { label: "Featured Artists", to: "/featured-artists" },
] as const;

// Footer is a three-part layout: link column, centered logo, link column + copyright.
export const footerLeftLinks = [
  { label: "Home", to: "/" },
  { label: "For Collectors", to: "/collectors" },
  { label: "Featured Artists", to: "/featured-artists" },
  { label: "Collector Memberships", to: "/collector-membership" },
  { label: "My Galleries", to: "/my-galleries" },
  { label: "Saved Searches", to: "/saved-searches" },
  { label: "My Collection", to: "/my-collection" },
  { label: "Room Preview", to: "/room-preview" },
] as const;

export const footerRightLinks = [
  { label: "For Artists", to: "/for-artists" },
  { label: "Sign up / Sign In", to: "/auth" },
  { label: "Artist Memberships", to: "/artist-membership" },
  { label: "Member Services", to: "/member-services" },
  { label: "Membership & Billing", to: "/billing" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;
