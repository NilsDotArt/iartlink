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
] as const;