import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { CategoryFields } from "@/components/CategoryFields";
import { blankCategories, type ArtCategories } from "@/lib/art-categories";
import { withUrls } from "@/lib/artworks";
import { priceLabel } from "@/lib/portfolio";
import { useMembership } from "@/hooks/use-membership";
import { portfolioLimit } from "@/lib/membership";
import { MemberNav } from "@/components/membership/MemberNav";

export const Route = createFileRoute("/_authenticated/portfolio")({
  head: () => ({
    meta: [
      { title: "My Portfolio — International Art Showcase" },
      { name: "description", content: "Apply for a juried artist portfolio and list your work in the IAS marketplace." },
      { property: "og:title", content: "My Portfolio — International Art Showcase" },
      { property: "og:description", content: "Apply for a juried artist portfolio and list your work in the IAS marketplace." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PortfolioPage,
});

type Profile = { display_name: string; statement: string; biography: string; location: string; website: string; contact_email: string; video_url: string };
const emptyProfile: Profile = { display_name: "", statement: "", biography: "", location: "", website: "", contact_email: "", video_url: "" };
type Work = { file: File | null; title: string; year: string; media: string; dimensions: string; price: string; onRequest: boolean; collection_name: string } & ArtCategories;
const blankWork = (): Work => ({ file: null, title: "", year: "", media: "", dimensions: "", price: "", onRequest: false, collection_name: "", ...blankCategories() });

const statusText: Record<string, string> = {
  pending: "Under jury review — your portfolio goes public once approved.",
  approved: "Approved — your portfolio is live.",
  rejected: "Not accepted this time. You can update your work and contact us.",
};

function PortfolioPage() {
  const membership = useMembership();
  const level = membership.level("artist");
  const qc = useQueryClient();
  const q = useQuery({
    queryKey: ["my-portfolio"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) throw new Error("Sign in required");
      const uid = u.user.id;
      const [{ data: profile }, { data: works }] = await Promise.all([
        supabase.from("artist_profiles").select("*").eq("user_id", uid).maybeSingle(),
        supabase.from("portfolio_works").select("*").eq("user_id", uid).order("created_at", { ascending: false }),
      ]);
      return { uid, profile, works: await withUrls(works ?? []) };
    },
  });
  const [p, setP] = useState<Profile>(emptyProfile);
  const [w, setW] = useState<Work>(blankWork());
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (q.data?.profile) { const { display_name, statement, biography, location, website, contact_email, video_url } = q.data.profile; setP({ display_name, statement, biography, location, website, contact_email, video_url }); } }, [q.data?.profile]);
  const refresh = () => qc.invalidateQueries({ queryKey: ["my-portfolio"] });

  const saveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.data) return;
    const uid = q.data.uid;
    const res = q.data.profile
      ? await supabase.from("artist_profiles").update({ ...p, membership_environment: membership.environment }).eq("user_id", uid)
      : await supabase.from("artist_profiles").insert({ ...p, user_id: uid, membership_environment: membership.environment });
    if (res.error) toast.error(res.error.message); else { toast.success(q.data.profile ? "Profile saved" : "Application sent to the jury"); refresh(); }
  };

  const addWork = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!w.file || !q.data) return;
    if (q.data.works.length >= portfolioLimit(level)) { toast.error("Your portfolio limit is reached. Upgrade to add more work."); return; }
    setBusy(true);
    try {
      const uid = q.data.uid;
      const path = `${uid}/portfolio/${crypto.randomUUID()}.${w.file.name.split(".").pop()}`;
      const up = await supabase.storage.from("artworks").upload(path, w.file);
      if (up.error) throw up.error;
      const { file: _f, price, onRequest, year, ...rest } = w;
      const ins = await supabase.from("portfolio_works").insert({
        ...rest, user_id: uid, image_path: path, year: year ? Number(year) : null,
        price_cents: !onRequest && price ? Math.round(Number(price) * 100) : null, price_on_request: onRequest, membership_environment: membership.environment,
      });
      if (ins.error) { await supabase.storage.from("artworks").remove([path]); throw ins.error; }
      toast.success("Work added"); setW(blankWork()); refresh();
    } catch (err) { toast.error((err as Error).message); } finally { setBusy(false); }
  };

  const remove = async (id: string, path: string) => {
    await supabase.from("portfolio_works").delete().eq("id", id);
    await supabase.storage.from("artworks").remove([path]);
    refresh();
  };

  if (q.isLoading) return null;
  const profile = q.data?.profile;
  const set = (patch: Partial<Profile>) => setP({ ...p, ...patch });

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <MemberNav />
      <p className="section-label">Portfolio & marketplace</p>
      <h1 className="section-heading mt-3">My portfolio</h1>
      <p className="mt-4 text-muted-foreground">
        List your work for collectors — no exhibition entry needed. IAS is a juried environment, so every portfolio is reviewed before it goes public. Buyers contact you directly; we take no commission.
      </p>
      <div className="mt-6 border-y border-border py-5"><p>{q.data?.works.length ?? 0} / {portfolioLimit(level)} artworks · {level===2?"Studio":level===1?"Portfolio":"Starter"}</p><Link to="/artist-membership" className="mt-2 inline-block text-sm underline">Membership options</Link>{level>=1&&<Link to="/portfolio-insights" className="ml-5 text-sm underline">Visitor insights</Link>}{level>=2&&<Link to="/portfolio-export" className="ml-5 text-sm underline">Download portfolio</Link>}</div>
      {profile && (
        <div className="mt-6 flex items-center gap-3">
          <Badge variant={profile.status === "approved" ? "default" : "secondary"}>{profile.status}</Badge>
          <span className="text-sm text-muted-foreground">{statusText[profile.status]}</span>
          {profile.status === "approved" && <Link to="/artists/$id" params={{ id: profile.user_id }} className="text-sm underline">View</Link>}
        </div>
      )}

      <form onSubmit={saveProfile} className="mt-10 space-y-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2"><Label>Artist name</Label><Input required value={p.display_name} onChange={(e) => set({ display_name: e.target.value })} /></div>
          <div className="space-y-2"><Label>Location</Label><Input placeholder="Berlin, Germany" value={p.location} onChange={(e) => set({ location: e.target.value })} /></div>
          <div className="space-y-2"><Label>Contact email (shown to buyers)</Label><Input type="email" required value={p.contact_email} onChange={(e) => set({ contact_email: e.target.value })} /></div>
          <div className="space-y-2"><Label>Website</Label><Input value={p.website} onChange={(e) => set({ website: e.target.value })} /></div>
        </div>
        <div className="space-y-2"><Label>Artist statement</Label><Textarea required rows={4} value={p.statement} onChange={(e) => set({ statement: e.target.value })} /></div>
        <div className="space-y-2"><Label>Biography</Label><Textarea required rows={4} value={p.biography} onChange={(e) => set({ biography: e.target.value })} /></div>
        {level>=2&&<div className="space-y-2"><Label>Artist video (HTTPS link)</Label><Input type="url" value={p.video_url} placeholder="https://…" onChange={e=>set({video_url:e.target.value})}/></div>}
        <Button className="btn-cta btn-cta-on-white">{profile ? "Save profile" : "Apply for a portfolio"}</Button>
      </form>

      {profile && (
        <>
          <h2 className="mt-16 text-3xl">Add a work</h2>
          <form onSubmit={addWork} className="mt-6 space-y-4 border border-border bg-card p-6">
            <Input type="file" accept="image/*" required onChange={(e) => setW({ ...w, file: e.target.files?.[0] ?? null })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2"><Label>Title</Label><Input required value={w.title} onChange={(e) => setW({ ...w, title: e.target.value })} /></div>
              <div className="space-y-2"><Label>Year of completion</Label><Input type="number" min={1900} max={2100} value={w.year} onChange={(e) => setW({ ...w, year: e.target.value })} /></div>
              <div className="space-y-2"><Label>Media</Label><Input placeholder="Oil on canvas" value={w.media} onChange={(e) => setW({ ...w, media: e.target.value })} /></div>
              <div className="space-y-2"><Label>Dimensions</Label><Input placeholder="24 x 36 in" value={w.dimensions} onChange={(e) => setW({ ...w, dimensions: e.target.value })} /></div>
              <div className="space-y-2">
                <Label>Price (USD)</Label>
                <Input type="number" min={0} required={!w.onRequest} disabled={w.onRequest} value={w.price} onChange={(e) => setW({ ...w, price: e.target.value })} />
                <label className="flex items-center gap-2 text-xs text-muted-foreground">
                  <input type="checkbox" checked={w.onRequest} onChange={(e) => setW({ ...w, onRequest: e.target.checked, price: "" })} /> Price on request / not for sale
                </label>
              </div>
              <CategoryFields value={w} onChange={(patch) => setW({ ...w, ...patch })} />
              {level>=1&&<div className="space-y-2"><Label>Collection</Label><Input placeholder="e.g. Summer studies" value={w.collection_name} onChange={e=>setW({...w,collection_name:e.target.value})}/></div>}
            </div>
            <Button disabled={busy}>{busy ? "Uploading…" : "Add to portfolio"}</Button>
          </form>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {q.data?.works.map((x) => (
              <figure key={x.id}>
                {x.url && <img src={x.url} alt={x.title} className="aspect-square w-full object-cover" />}
                <figcaption className="mt-2 text-sm">
                  <span className="font-serif italic">{x.title}</span> · {priceLabel(x)}
                  {level>=1&&<Input aria-label={`Collection for ${x.title}`} defaultValue={x.collection_name} className="mt-2" placeholder="Collection name" onBlur={async e=>{const {error}=await supabase.from("portfolio_works").update({collection_name:e.target.value}).eq("id",x.id);if(error)toast.error(error.message);}}/>}
                  <Button variant="ghost" size="sm" onClick={() => remove(x.id, x.image_path)}>Remove</Button>
                </figcaption>
              </figure>
            ))}
          </div>
        </>
      )}
    </main>
  );
}
