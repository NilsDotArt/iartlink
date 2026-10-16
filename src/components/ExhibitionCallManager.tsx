import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Plus, Pencil, Trash2, Save, X } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { CALLS_QUERY_KEY, localDateInput, twoWeeksLater, type ExhibitionCall } from '@/lib/exhibition-calls';
import abstraction from '@/assets/category-painting.jpg';
import figurativeAsset from '@/assets/call-figurative.jpg.asset.json';
const figurative = figurativeAsset.url;

type Draft = { id?: string; name: string; description: string; image_path: string; submission_deadline: string; starts_at: string; is_published: boolean };

export function ExhibitionCallManager() {
  const qc = useQueryClient();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [removeId, setRemoveId] = useState<string | null>(null);
  const query = useQuery({ queryKey: ['admin-exhibition-calls'], queryFn: async () => {
    const { data, error } = await supabase.from('exhibition_calls').select('*').order('starts_at');
    if (error) throw error;
    const paths = data.filter((c) => c.image_path).map((c) => c.image_path);
    const signed = paths.length ? await supabase.storage.from('artworks').createSignedUrls(paths, 3600) : null;
    return data.map((c) => ({ ...c, image_url: signed?.data?.find((s) => s.path === c.image_path)?.signedUrl }));
  } });
  const refresh = async () => { await Promise.all([qc.invalidateQueries({ queryKey: ['admin-exhibition-calls'] }), qc.invalidateQueries({ queryKey: CALLS_QUERY_KEY })]); };
  const edit = (call: ExhibitionCall) => { setFile(null); setDraft({ ...call, submission_deadline: localDateInput(call.submission_deadline), starts_at: localDateInput(call.starts_at) }); };
  const add = () => {
    const latest = query.data?.at(-1);
    setFile(null);
    setDraft({ name: '', description: '', image_path: '', is_published: false,
      submission_deadline: localDateInput(latest ? twoWeeksLater(latest.submission_deadline) : new Date(Date.now() + 14 * 86400000).toISOString()),
      starts_at: localDateInput(latest ? twoWeeksLater(latest.starts_at) : new Date(Date.now() + 15 * 86400000).toISOString()) });
  };
  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!draft) return;
    if (!draft.image_path && !file && !draft.id) { toast.error('Choose an exhibition image.'); return; }
    if (Date.parse(draft.starts_at) <= Date.parse(draft.submission_deadline)) { toast.error('The exhibition must start after its submission deadline.'); return; }
    setBusy(true);
    try {
      const id = draft.id ?? crypto.randomUUID();
      let path = draft.image_path;
      if (file) {
        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) throw new Error('Use a JPG, PNG or WebP image under 10 MB.');
        path = `exhibition-calls/${id}/${crypto.randomUUID()}.${file.type.split('/')[1]}`;
        const upload = await supabase.storage.from('artworks').upload(path, file);
        if (upload.error) throw upload.error;
      }
      const row = { id, name: draft.name.trim(), description: draft.description.trim(), image_path: path, submission_deadline: new Date(draft.submission_deadline).toISOString(), starts_at: new Date(draft.starts_at).toISOString(), is_published: draft.is_published };
      const result = draft.id ? await supabase.from('exhibition_calls').update(row).eq('id', id) : await supabase.from('exhibition_calls').insert(row);
      if (result.error) throw result.error;
      await refresh(); setDraft(null); setFile(null); toast.success('Exhibition call saved.');
    } catch (error) { toast.error(error instanceof Error ? error.message : 'Could not save exhibition call.'); }
    finally { setBusy(false); }
  };
  const remove = async (id: string) => {
    setBusy(true);
    const { error } = await supabase.from('exhibition_calls').delete().eq('id', id);
    if (error) toast.error('Could not delete this call. Hide it if it already has submissions.');
    else { await refresh(); toast.success('Exhibition call deleted.'); }
    setRemoveId(null); setBusy(false);
  };
  return <section className="mt-12 border-y border-border py-8">
    <div className="flex flex-wrap items-center justify-between gap-4"><h2 className="text-3xl">Exhibition calls</h2><Button onClick={add} className="btn-cta"><Plus />New juried show</Button></div>
    {query.isError && <p role="alert" className="mt-4 text-destructive">Could not load exhibition calls.</p>}
    {draft && <form onSubmit={save} className="mt-8 space-y-5">
      <div className="space-y-2"><Label htmlFor="call-name">Exhibition name</Label><Input id="call-name" required maxLength={160} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} /></div>
      <div className="space-y-2"><Label htmlFor="call-description">Description</Label><Textarea id="call-description" required rows={5} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} /></div>
      <div className="space-y-2"><Label htmlFor="call-image">Exhibition image</Label><Input id="call-image" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setFile(e.target.files?.[0] ?? null)} /></div>
      <div className="grid gap-5 sm:grid-cols-2"><div className="space-y-2"><Label htmlFor="call-deadline">Submission deadline (local time)</Label><Input id="call-deadline" type="datetime-local" required value={draft.submission_deadline} onChange={(e) => setDraft({ ...draft, submission_deadline: e.target.value })} /></div><div className="space-y-2"><Label htmlFor="call-start">Exhibition starts (local time)</Label><Input id="call-start" type="datetime-local" required value={draft.starts_at} onChange={(e) => setDraft({ ...draft, starts_at: e.target.value })} /></div></div>
      <div className="flex items-center gap-3"><Switch id="call-published" checked={draft.is_published} onCheckedChange={(value) => setDraft({ ...draft, is_published: value })} /><Label htmlFor="call-published">Show on website</Label></div>
      <div className="flex gap-3"><Button disabled={busy} type="submit" className="btn-cta"><Save />{busy ? 'Saving…' : 'Save exhibition'}</Button><Button type="button" variant="outline" onClick={() => setDraft(null)}><X />Cancel</Button></div>
    </form>}
    <div className="mt-8 divide-y divide-border">{query.data?.map((call) => <article key={call.id} className="flex flex-wrap items-center gap-5 py-5">
      <img src={call.image_url || (call.id.endsWith('002') ? figurative : abstraction)} alt={call.name} width={96} height={72} className="h-18 w-24 object-cover" />
      <div className="min-w-0 flex-1"><h3 className="break-words text-xl">{call.name}</h3><p className="mt-1 text-sm text-muted-foreground">{call.is_published ? 'Visible' : 'Draft'} · Deadline {new Date(call.submission_deadline).toLocaleDateString()} · Opens {new Date(call.starts_at).toLocaleDateString()}</p></div>
      <Button variant="outline" size="icon" aria-label={`Edit ${call.name}`} title={`Edit ${call.name}`} onClick={() => edit(call)}><Pencil /></Button>
      <Button variant="outline" size="icon" aria-label={`Delete ${call.name}`} title={`Delete ${call.name}`} onClick={() => setRemoveId(call.id)}><Trash2 /></Button>
      {removeId === call.id && <div className="flex w-full flex-wrap items-center gap-3"><p>Delete {call.name}?</p><Button variant="destructive" disabled={busy} onClick={() => remove(call.id)}>Delete call</Button><Button variant="outline" onClick={() => setRemoveId(null)}>Keep call</Button></div>}
    </article>)}</div>
  </section>;
}