import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { withUrls, type Artwork, type Submission } from "@/lib/artworks";
import { formatUsd } from "@/lib/pricing";
import { PortfolioReview } from "@/components/PortfolioReview";
import { ExhibitionCallManager } from "@/components/ExhibitionCallManager";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Jury Admin — iArtLink" },
      { name: "description", content: "Review submissions and select the exhibition and winners." },
      { property: "og:title", content: "Jury Admin — iArtLink" },
      { property: "og:description", content: "Review submissions and select the exhibition and winners." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { isAdmin, loading } = useAuth();
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["admin-all"],
    enabled: isAdmin,
    queryFn: async () => {
      const [{ data: subs }, { data: arts }] = await Promise.all([
        supabase.from("submissions").select("*").order("created_at", { ascending: false }),
        supabase.from("artworks").select("*").order("created_at"),
      ]);
      return { subs: (subs ?? []) as Submission[], arts: await withUrls((arts ?? []) as Artwork[]) };
    },
  });

  const refresh = () => {
    qc.invalidateQueries({ queryKey: ["admin-all"] });
    qc.invalidateQueries({ queryKey: ["exhibition"] });
  };

  const setAccepted = async (a: Artwork, accepted: boolean) => {
    const { error } = await supabase.from("artworks").update({ accepted, ...(accepted ? {} : { placement: null }) }).eq("id", a.id);
    if (error) toast.error(error.message); else refresh();
  };

  const setPlacement = async (a: Artwork, p: number | null) => {
    if (p) await supabase.from("artworks").update({ placement: null }).eq("placement", p);
    const { error } = await supabase.from("artworks").update({ placement: p, ...(p ? { accepted: true } : {}) }).eq("id", a.id);
    if (error) toast.error(error.message); else refresh();
  };

  const setPaid = async (s: Submission, paid: boolean) => {
    const { error } = await supabase.from("submissions").update({ payment_status: paid ? "paid" : "pending", paid_at: paid ? new Date().toISOString() : null }).eq("id", s.id);
    if (error) toast.error(error.message); else refresh();
  };

  if (loading) return null;
  if (!isAdmin) return <main className="mx-auto max-w-3xl px-6 py-20 text-muted-foreground">You don't have access to this page.</main>;

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="eyebrow">Jury</p>
      <h1 className="mt-2 text-6xl">All submissions</h1>
      <p className="mt-3 text-sm text-muted-foreground">{q.data?.subs.length ?? 0} submissions · {q.data?.arts.filter((a) => a.accepted).length ?? 0} works selected</p>
      <ExhibitionCallManager />
      <PortfolioReview />
      <h2 className="mt-16 text-4xl">Exhibition entries</h2>
      <div className="mt-12 space-y-14">
        {q.data?.subs.map((s) => (
          <section key={s.id} className="border-t border-border pt-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <h2 className="text-3xl">{s.artist_name}</h2>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{s.artist_statement}</p>
                <details className="mt-2 text-sm text-muted-foreground"><summary className="cursor-pointer">Biography</summary><p className="mt-2 whitespace-pre-line">{s.biography}</p></details>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm">{formatUsd(s.amount_cents)}</span>
                <Badge variant={s.payment_status === "paid" ? "default" : "secondary"}>{s.payment_status === "paid" ? "Paid" : "Unpaid"}</Badge>
                <label className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Switch checked={s.payment_status === "paid"} onCheckedChange={(v) => setPaid(s, v)} /> Mark paid
                </label>
              </div>
            </div>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {q.data?.arts.filter((a) => a.submission_id === s.id).map((a) => (
                <div key={a.id} className={`border bg-card p-3 ${a.accepted ? "border-accent" : "border-border"}`}>
                  {a.url && <img src={a.url} alt={a.title} loading="lazy" className="aspect-square w-full object-cover" />}
                  <p className="mt-3 font-serif text-lg font-light">{a.title}{a.year ? `, ${a.year}` : ""}</p>
                  <p className="text-xs text-muted-foreground">{[a.medium_category, a.subject, a.style, a.size_class, a.orientation].filter(Boolean).join(" · ")}</p>
                  <p className="text-xs text-muted-foreground">{a.media} · {a.dimensions} · {a.price_on_request ? "Price on request" : a.price_cents != null ? `$${(a.price_cents / 100).toLocaleString()}` : "—"}</p>
                  <label className="mt-3 flex items-center gap-2 text-sm">
                    <Switch checked={a.accepted} onCheckedChange={(v) => setAccepted(a, v)} /> In the show
                  </label>
                  <select
                    className="mt-3 w-full border border-input bg-background px-2 py-1.5 text-sm"
                    value={a.placement ?? ""}
                    onChange={(e) => setPlacement(a, e.target.value ? Number(e.target.value) : null)}
                  >
                    <option value="">No award</option>
                    <option value="1">1st place (featured)</option>
                    <option value="2">2nd place</option>
                    <option value="3">3rd place</option>
                  </select>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
