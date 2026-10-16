import { createServerFn } from '@tanstack/react-start';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '@/integrations/supabase/types';
import type { ExhibitionCall } from '@/lib/exhibition-calls';

export const listExhibitionCalls = createServerFn({ method: 'GET' }).handler(async (): Promise<ExhibitionCall[]> => {
  const key = process.env['SUPABASE_PUBLISHABLE_KEY'];
  const url = process.env['SUPABASE_URL'];
  if (!key || !url) throw new Error('Exhibition calls unavailable');
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: (input, init) => {
      const headers = new Headers(init?.headers);
      if (key.startsWith('sb_') && headers.get('Authorization') === `Bearer ${key}`) headers.delete('Authorization');
      headers.set('apikey', key);
      return fetch(input, { ...init, headers });
    } },
  });
  const { data, error } = await client.from('exhibition_calls')
    .select('id,name,description,image_path,submission_deadline,starts_at,is_published,created_at')
    .eq('is_published', true).order('starts_at');
  if (error) throw new Error('Exhibition calls unavailable');
  const paths = (data ?? []).filter((call) => call.image_path).map((call) => call.image_path);
  const signed = paths.length ? await client.storage.from('artworks').createSignedUrls(paths, 3600) : null;
  const browserUrl = import.meta.env['VITE_SUPABASE_URL'];
  return (data ?? []).map((call) => {
    const signedUrl = signed?.data?.find((image) => image.path === call.image_path)?.signedUrl;
    return { ...call, image_url: signedUrl && browserUrl ? signedUrl.replace(url.replace(/\/+$/, ''), browserUrl.replace(/\/+$/, '')) : undefined };
  });
});