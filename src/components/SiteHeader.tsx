import { Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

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
        <nav className="flex flex-wrap items-center gap-5">
          <Link to="/" className={link} activeOptions={{ exact: true }} activeProps={active}>Home</Link>
          <Link to="/exhibition" className={link} activeProps={active}>Discover Art</Link>
          <Link to="/artists" className={link} activeProps={active}>Artists</Link>
          <Link to="/collectors" className={link} activeProps={active}>For Collectors</Link>
          <Link to="/featured-artists" className={link} activeProps={active}>Featured Artists</Link>
          <Link to="/about" className={link} activeProps={active}>About</Link>
          <Link to="/contact" className={link} activeProps={active}>Contact</Link>
          {user && <Link to="/portfolio" className={link} activeProps={active}>My Portfolio</Link>}
          {isAdmin && <Link to="/admin" className={link} activeProps={active}>Admin</Link>}
          {user ? (
            <button className={link} onClick={() => supabase.auth.signOut()}>Sign out</button>
          ) : (
            <Link to="/auth" search={{ next: "/submit" }} className={link}>Sign in</Link>
          )}
          <Button asChild size="sm" className="btn-cta btn-cta-on-white"><Link to="/submit">Call for Artists</Link></Button>
        </nav>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 py-10 text-sm text-muted-foreground">
        <p className="font-serif text-lg text-foreground">International Art Showcase</p>
        <p>Empowering artists by helping them gain recognition.</p>
      </div>
    </footer>
  );
}
