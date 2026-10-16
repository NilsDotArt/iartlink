import { Link } from "@tanstack/react-router";
import logoH from "@/assets/iartlink-logo-horizontal.png.asset.json";
import logoSqUrl from "@/assets/iartlink-logo-square-clean.png";
const logoSq = { url: logoSqUrl };
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { mainNavigation, footerLeftLinks, footerRightLinks } from "@/lib/site-navigation";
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
          <img src={logoH.url} alt="iArtLink — Art connects" width={1983} height={700} className="h-14 w-auto md:h-16" />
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
  const year = new Date().getFullYear();
  const footerLink = "text-sm text-muted-foreground transition-colors hover:text-foreground";
  return (
    <footer className="border-t border-border bg-studio-surround">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-6 py-24 md:py-32">
        <div className="grid w-full grid-cols-1 items-center gap-16 md:grid-cols-[1fr_auto_1fr] lg:gap-28">
          <nav aria-label="Footer navigation" className="order-2 flex flex-col items-center gap-5 md:order-1 md:items-end md:pr-6">
            {footerLeftLinks.map((item) => <Link key={item.to} to={item.to} className={footerLink}>{item.label}</Link>)}
          </nav>
          <Link to="/" aria-label="iArtLink home" className="order-1 justify-self-center md:order-2">
            <img src={logoSq.url} alt="iArtLink — Art connects" width={1254} height={1254} className="h-52 w-auto md:h-64" />
          </Link>
          <div className="order-3 flex flex-col items-center gap-12 md:items-start md:pl-6">
            <nav aria-label="Footer account navigation" className="flex flex-col items-center gap-5 md:items-start">
              {footerRightLinks.map((item) => <Link key={item.to} to={item.to} className={footerLink}>{item.label}</Link>)}
            </nav>
            <p className="text-xs tracking-wide text-muted-foreground">© {year} iArtLink — Art connects. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
