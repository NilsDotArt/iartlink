import { Link } from "@tanstack/react-router";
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
        <Link to="/" className="font-serif text-2xl leading-none">
          International <span className="italic">Art Showcase</span>
        </Link>
        <nav aria-label="Main navigation" className="flex flex-wrap items-center gap-x-5 gap-y-4">
          {mainNavigation.map((item) => <Link key={item.to} to={item.to} className={link} activeOptions={{ exact: true }} activeProps={active}>{item.label}</Link>)}
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="ghost" className="text-sm"><UserRound />My Account<ChevronDown /></Button></DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild><Link to="/portfolio">My Portfolio</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/submit">My Submissions</Link></DropdownMenuItem>
                {isAdmin && <DropdownMenuItem asChild><Link to="/admin">Admin</Link></DropdownMenuItem>}
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={() => { void supabase.auth.signOut(); }}>Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link to="/auth" search={{ next: "/for-artists" }} className={link}>Sign Up &amp; Sign In</Link>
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
        <div><Link to="/" className="font-serif text-2xl">International <em>Art</em> Showcase</Link><p className="mt-4 max-w-xs text-sm text-muted-foreground">Connecting art lovers, collectors and artists through exceptional work.</p></div>
        <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-8 gap-y-4 self-start sm:grid-cols-3">
          {footerNavigation.map((item) => <Link key={item.to} to={item.to} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{item.label}</Link>)}
        </nav>
      </div>
    </footer>
  );
}
