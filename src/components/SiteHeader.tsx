import { Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

export function SiteHeader() {
  const { user, isAdmin } = useAuth();
  const link = "text-sm text-muted-foreground hover:text-foreground transition-colors";
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link to="/" className="font-serif text-2xl">Open Call</Link>
        <nav className="flex items-center gap-6">
          <Link to="/exhibition" className={link} activeProps={{ className: "text-foreground" }}>Exhibition</Link>
          <Link to="/submit" className={link} activeProps={{ className: "text-foreground" }}>Submit</Link>
          {isAdmin && <Link to="/admin" className={link} activeProps={{ className: "text-foreground" }}>Admin</Link>}
          {user ? (
            <button className={link} onClick={() => supabase.auth.signOut()}>Sign out</button>
          ) : (
            <Link to="/auth" search={{ next: "/submit" }} className={link}>Sign in</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
