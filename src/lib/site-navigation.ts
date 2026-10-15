export const mainNavigation = [
  { label: "Home", to: "/" },
  { label: "For Collectors", to: "/collectors" },
  { label: "For Artists", to: "/for-artists" },
  { label: "Featured Artists", to: "/featured-artists" },
] as const;

export const footerNavigation = [
  ...mainNavigation,
  { label: "Sign up / Sign In", to: "/auth" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Collector Memberships", to: "/collector-membership" },
  { label: "Artist Memberships", to: "/artist-membership" },
  { label: "My Galleries", to: "/my-galleries" },
  { label: "Saved Searches", to: "/saved-searches" },
  { label: "My Collection", to: "/my-collection" },
  { label: "Room Preview", to: "/room-preview" },
  { label: "Member Services", to: "/member-services" },
  { label: "Membership & Billing", to: "/billing" },
] as const;