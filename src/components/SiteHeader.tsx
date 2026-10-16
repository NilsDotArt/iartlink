import { Link } from "@tanstack/react-router";
import logoH from "@/assets/iartlink-logo-horizontal.png.asset.json";
import logoSq from "@/assets/iartlink-logo-square.png.asset.json";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { mainNavigation, footerNavigation } from "@/lib/site-navigation";
import { UserRound, ChevronDown } from "lucide-react";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

export function SiteHeader() {
  const { user, isAdmin } = useAuth();
  const link = "text-sm text-muted-foreground hover:text-foreground transition-colors";
  const active = { className: "text-foreground" };
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-5">
        <Link to="/" aria-label="iArtLink home" className="shrink-0">
          <img src={logoH.url} alt="iArtLink — Art connects" width={1983} height={793} className="h-14 w-auto mix-blend-multiply md:h-16" />
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-4">
          {mainNavigation.map((item) => item.to === "/collectors" || item.to === "/for-artists" ? <DropdownMenu key={item.to}><DropdownMenuTrigger asChild><Button variant="ghost" className={link}>{item.label}<ChevronDown /></Button></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem asChild><Link to={item.to}>Overview</Link></DropdownMenuItem><DropdownMenuItem asChild><Link to={item.to === "/collectors" ? "/collector-membership" : "/artist-membership"}>Membership plans</Link></DropdownMenuItem><DropdownMenuItem asChild><Link to={item.to === "/collectors" ? "/my-galleries" : "/portfolio"}>{item.to === "/collectors" ? "My galleries" : "My portfolio"}</Link></DropdownMenuItem><DropdownMenuItem asChild><Link to={item.to === "/collectors" ? "/exhibition" : "/submit"}>{item.to === "/collectors" ? "Discover art" : "Enter an exhibition"}</Link></DropdownMenuItem></DropdownMenuContent></DropdownMenu> : <Link key={item.to} to={item.to} className={link} activeOptions={{ exact: true }} activeProps={active}>{item.label}</Link>)}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="ghost" className="text-sm"><UserRound />My Account<ChevronDown /></Button></DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild><Link to="/portfolio">My Portfolio</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/submit">My Submissions</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/my-galleries">My Galleries</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/saved-searches">Saved Searches</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/my-collection">My Collection</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/room-preview">Room Preview</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/member-services">Member Services</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/billing">Membership & Billing</Link></DropdownMenuItem>
                {isAdmin && <DropdownMenuItem asChild><Link to="/admin">Admin</Link></DropdownMenuItem>}
                {isAdmin && <DropdownMenuItem asChild><Link to="/member-admin">Member Requests</Link></DropdownMenuItem>}
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => { void supabase.auth.signOut(); }}>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to="/auth" search={{ next: "/for-artists" }} className={link}>Sign up / Sign In</Link>
          )}
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-studio-surround">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1fr_2fr]">
        <div className="flex flex-col items-center text-center md:items-start md:text-left"><Link to="/" aria-label="iArtLink home"><img src={logoSq.url} alt="iArtLink — Art connects" width={1254} height={1254} loading="lazy" className="size-40 mix-blend-multiply" /></Link><p className="mt-2 max-w-xs text-sm text-muted-foreground">Connecting art lovers, collectors and artists. Home of the International Art Showcase juried exhibitions.</p></div>
        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-4 self-start sm:grid-cols-3">
          {footerNavigation.map((item) => <Link key={item.to} to={item.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{item.label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}
