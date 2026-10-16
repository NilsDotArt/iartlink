import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { submissionPriceCents, formatUsd } from "@/lib/pricing";
import { SubmissionCheckout } from "@/components/SubmissionCheckout";
import { PaymentTestModeBanner } from "@/components/PaymentTestModeBanner";
import { confirmSubmissionPayment } from "@/utils/payments.functions";
import { getStripeEnvironment } from "@/lib/stripe";
import { useEffect } from "react";
import { CategoryFields } from "@/components/CategoryFields";
import { blankCategories, type ArtCategories } from "@/lib/art-categories";
import { exhibitionCallsOptions } from "@/components/ExhibitionCalls";
import { currentCalls } from "@/lib/exhibition-calls";
import { Reveal } from "@/components/motion";

export const Route = createFileRoute("/_authenticated/submit")({
  validateSearch: (search: Record<string, unknown>): { session_id?: string; call?: string } => {
    const sid = search['session_id'];
    return { ...(typeof sid === "string" ? { session_id: sid } : {}), ...(typeof search['call'] === 'string' ? { call: search['call'] } : {}) };
  },
  head: () => ({
    meta: [
      { title: "Submit Your Work — iArtLink" },
      { name: "description", content: "Enter the juried exhibition: upload your works, statement and biography." },
      { property: "og:title", content: "Submit Your Work — iArtLink" },
      { property: "og:description", content: "Enter the juried exhibition: upload your works, statement and biography." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SubmitPage,
});

type Entry = { file: File | null; title: string; year: string; media: string; dimensions: string; price: string; onRequest: boolean } & ArtCategories;
const blank = (): Entry => ({ file: null, title: "", year: "", media: "", dimensions: "", price: "", onRequest: false, ...blankCategories() });

function SubmitPage() {
  const qc = useQueryClient();
  const [name, setName] = useState("");
  const [statement, setStatement] = useState("");
  const [bio, setBio] = useState("");
  const [entries, setEntries] = useState<Entry[]>([blank()]);
  const [busy, setBusy] = useState(false);
  const [payingFor, setPayingFor] = useState<string | null>(null);
  const { session_id: sessionId, call: requestedCall } = Route.useSearch();
  const callsQuery = useQuery(exhibitionCallsOptions);
  const calls = currentCalls(callsQuery.data ?? [], Date.now());
  const [selectedCall, setSelectedCall] = useState<string | null>(null);
  const callId = selectedCall ?? requestedCall ?? calls[0]?.id ?? '';

  const mine = useQuery({
    queryKey: ["my-submissions"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) throw new Error('Please sign in.');
      const { data } = await supabase.from("submissions").select("*, artworks(title)").eq("user_id", u.user.id).order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  useEffect(() => {
    if (!sessionId) return;
    (async () => {
      const result = await confirmSubmissionPayment({
        data: { sessionId, environment: getStripeEnvironment() },
      });
      if ("error" in result) {
        toast.error(result.error);
      } else if (result.paid) {
        toast.success("Payment received — thank you!");
      }
      qc.invalidateQueries({ queryKey: ["my-submissions"] });
    })();
  }, [sessionId, qc]);

  const update = (i: number, patch: Partial<Entry>) =>
    setEntries((es) => es.map((e, j) => (j === i ? { ...e, ...patch } : e)));

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!calls.some((call) => call.id === callId)) { toast.error('Choose an open exhibition call.'); return; }
    if (entries.some((e) => !e.file || !e.title)) { toast.error("Each work needs an image and a title."); return; }
    setBusy(true);
    try {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) throw new Error('Please sign in.');
      const uid = u.user.id;
      const { data: sub, error } = await supabase
        .from("submissions")
        .insert({ user_id: uid, artist_name: name, artist_statement: statement, biography: bio, exhibition_call_id: callId })
        .select()
        .single();
      if (error) throw error;
      for (const e of entries) {
        if (!e.file) throw new Error('Each work needs an image.');
        const ext = e.file.name.split(".").pop();
        const path = `${uid}/${sub.id}/${crypto.randomUUID()}.${ext}`;
        const up = await supabase.storage.from("artworks").upload(path, e.file);
        if (up.error) throw up.error;
        const ins = await supabase.from("artworks").insert({
          submission_id: sub.id, user_id: uid, title: e.title,
          year: e.year ? Number(e.year) : null, media: e.media, dimensions: e.dimensions, image_path: path,
          price_cents: !e.onRequest && e.price ? Math.round(Number(e.price) * 100) : null,
          price_on_request: e.onRequest,
          medium_category: e.medium_category, subject: e.subject, style: e.style, size_class: e.size_class, orientation: e.orientation,
        });
        if (ins.error) throw ins.error;
      }
      toast.success("Submission received — please complete the entry fee payment below.");
      setEntries([blank()]); setName(""); setStatement(""); setBio("");
      setPayingFor(sub.id);
      qc.invalidateQueries({ queryKey: ["my-submissions"] });
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const total = submissionPriceCents(entries.length);

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <PaymentTestModeBanner />
      <p className="eyebrow">Call for entries</p>
      <h1 className="mt-2 text-6xl">Submit your work</h1>
      <p className="mt-4 text-muted-foreground">$20 covers up to 4 images. Each additional image is $5.</p>

      <Agreement />

      <form onSubmit={submit} className="mt-12 space-y-10">
        <div className="space-y-2"><Label htmlFor="entry-exhibition">Juried exhibition</Label><select id="entry-exhibition" required className="w-full rounded-md border border-input bg-background px-3 py-2" value={callId} onChange={(event) => setSelectedCall(event.target.value)}><option value="">Choose an exhibition</option>{calls.map((call) => <option key={call.id} value={call.id}>{call.name}</option>)}</select>{!calls.length && !callsQuery.isPending && <p className="text-sm text-muted-foreground">There are no open exhibition calls right now.</p>}</div>
        <section className="space-y-5">
          <div className="space-y-2"><Label>Artist name</Label><Input required value={name} onChange={(e) => setName(e.target.value)} /></div>
          <div className="space-y-2"><Label>Artist statement</Label><Textarea required rows={5} value={statement} onChange={(e) => setStatement(e.target.value)} /></div>
          <div className="space-y-2"><Label>Biography</Label><Textarea required rows={5} value={bio} onChange={(e) => setBio(e.target.value)} /></div>
        </section>

        <section className="space-y-6">
          <h2 className="text-3xl">Works</h2>
          {entries.map((e, i) => (
            <div key={i} className="space-y-4 border border-border bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="eyebrow">Work {i + 1}</span>
                {entries.length > 1 && (
                  <button type="button" className="text-xs text-muted-foreground underline" onClick={() => setEntries((es) => es.filter((_, j) => j !== i))}>Remove</button>
                )}
              </div>
              <Input type="file" accept="image/*" required onChange={(ev) => update(i, { file: ev.target.files?.[0] ?? null })} />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>Title</Label><Input required value={e.title} onChange={(ev) => update(i, { title: ev.target.value })} /></div>
                <div className="space-y-2"><Label>Year of completion</Label><Input type="number" min={1900} max={2100} value={e.year} onChange={(ev) => update(i, { year: ev.target.value })} /></div>
                <div className="space-y-2"><Label>Media</Label><Input placeholder="Oil on canvas" value={e.media} onChange={(ev) => update(i, { media: ev.target.value })} /></div>
                <div className="space-y-2"><Label>Dimensions</Label><Input placeholder='24 x 36 in' value={e.dimensions} onChange={(ev) => update(i, { dimensions: ev.target.value })} /></div>
                <div className="space-y-2">
                  <Label>Price (USD)</Label>
                  <Input type="number" min={0} step="1" placeholder="1200" required={!e.onRequest} disabled={e.onRequest} value={e.price} onChange={(ev) => update(i, { price: ev.target.value })} />
                  <label className="flex items-center gap-2 text-xs text-muted-foreground">
                    <input type="checkbox" checked={e.onRequest} onChange={(ev) => update(i, { onRequest: ev.target.checked, price: ev.target.checked ? "" : e.price })} />
                    Price on request / not for sale
                  </label>
                </div>
                <CategoryFields value={e} onChange={(p) => update(i, p)} />
              </div>
            </div>
          ))}
          <Button type="button" variant="outline" onClick={() => setEntries((es) => [...es, blank()])}>Add another work</Button>
        </section>

        <div className="flex items-center justify-between border-t border-border pt-6">
          <div>
            <p className="eyebrow">Entry fee</p>
            <p className="font-serif text-4xl">{formatUsd(total)}</p>
            <p className="text-xs text-muted-foreground">{entries.length} image{entries.length === 1 ? "" : "s"}</p>
          </div>
          <Button size="lg" disabled={busy || !calls.some((call) => call.id === callId)}>{busy ? "Uploading…" : "Submit entry"}</Button>
        </div>
      </form>

      {payingFor && (
        <section className="mt-12 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-3xl">Pay entry fee</h2>
            <button type="button" className="text-xs text-muted-foreground underline" onClick={() => setPayingFor(null)}>Pay later</button>
          </div>
          <p className="text-sm text-muted-foreground">Secure card or PayPal payment. Your entry is only complete once the fee is paid.</p>
          <SubmissionCheckout submissionId={payingFor} />
        </section>
      )}

      {!!mine.data?.length && (
        <section className="mt-20">
          <h2 className="text-3xl">Your submissions</h2>
          <ul className="mt-6 divide-y divide-border border-y border-border">
            {mine.data.map((s) => (
              <li key={s.id} className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium">{s.artist_name}</p>
                  <p className="text-xs text-muted-foreground">{s.image_count} images · {formatUsd(s.amount_cents)}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={s.payment_status === "paid" ? "default" : "secondary"}>
                    {s.payment_status === "paid" ? "Paid" : "Awaiting payment"}
                  </Badge>
                  {s.payment_status !== "paid" && (
                    <Button size="sm" variant="outline" onClick={() => setPayingFor(s.id)}>Pay now</Button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}

const agreementTerms = [
  "The exhibition is a juried competition — not all work submitted will be selected into the show.",
  "If selected, iArtLink may use images of your submitted artwork on its website and for promotional purposes.",
  "Artists retain all copyrights of the images they submit.",
  "Each selected work is shown with your name, title, year, dimensions, medium and your website or email, so buyers can contact you directly.",
  "Entry fees are non-refundable.",
];

function Agreement() {
  return (
    <section className="mt-16">
      <Reveal><p className="section-label">Before you apply</p><h2 className="section-heading mt-3">The agreement</h2></Reveal>
      <div className="mt-8 grid gap-x-12 gap-y-6 md:grid-cols-2">
        {agreementTerms.map((t, i) => (
          <Reveal key={i} delay={i * 60}>
            <div className="flex gap-5 border-t border-border pt-4">
              <span className="font-serif text-2xl font-light text-gold">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-sm text-muted-foreground">{t}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
