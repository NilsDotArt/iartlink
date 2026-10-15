import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { withUrls } from "@/lib/artworks";

/** Jury review of portfolio applications (admin only). */
export function PortfolioReview() {
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["admin-portfolios"],
    queryFn: async () => {
      const [{ data: profiles }, { data: works }] = await Promise.all([
        supabase.from("artist_profiles").select("*").order("created_at", { ascending: false }),
        supabase.from("portfolio_works").select("*").order("created_at"),
      ]);
      return { profiles: profiles ?? [], works: await withUrls(works ?? []) };
    },
  });
  const setStatus = async (user_id: string, status: string) => {
    const { error } = await supabase.from("artist_profiles").update({ status }).eq("user_id", user_id);
    if (error) toast.error(error.message);
    else { toast.success(`Portfolio ${status}`); qc.invalidateQueries({ queryKey: ["admin-portfolios"] }); }
  };
  return (
    <section className="mt-12">
      <h2 className="text-4xl">Portfolio applications</h2>
      {q.data?.profiles.length === 0 && <p className="mt-4 text-sm text-muted-foreground">No portfolio applications yet.</p>}
      <div className="mt-6 space-y-10">
        {q.data?.profiles.map((p) => (
          <div key={p.user_id} className="border-t border-border pt-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="text-2xl">{p.display_name}</h3>
                <p className="text-xs text-muted-foreground">{[p.location, p.contact_email, p.website].filter(Boolean).join(" · ")}</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={p.status === "approved" ? "default" : "secondary"}>{p.status}</Badge>
                <Button size="sm" variant="outline" onClick={() => setStatus(p.user_id, "approved")}>Approve</Button>
                <Button size="sm" variant="outline" onClick={() => setStatus(p.user_id, "rejected")}>Decline</Button>
              </div>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {q.data!.works.filter((w) => w.user_id === p.user_id).map((w) => (
                <figure key={w.id}>
                  {w.url && <img src={w.url} alt={w.title} loading="lazy" className="aspect-square w-full object-cover" />}
                  <figcaption className="mt-1 text-xs">{w.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
