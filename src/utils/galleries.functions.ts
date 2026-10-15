import {createServerFn} from '@tanstack/react-start';
import {createClient} from '@supabase/supabase-js';
import type {Database} from '@/integrations/supabase/types';
export const publicGallery=createServerFn({method:'GET'}).inputValidator((d:{token:string})=>{if(!/^[0-9a-f-]{36}$/i.test(d.token))throw new Error('Invalid gallery address');return d;}).handler(async({data})=>{
 const key=process.env['SUPABASE_PUBLISHABLE_KEY'];const url=process.env['SUPABASE_URL'];if(!key||!url)throw new Error('Gallery service unavailable');const client=createClient<Database>(url,key,{auth:{persistSession:false},global:{fetch:(input,init)=>{const h=new Headers(init?.headers);if(key.startsWith('sb_'))h.delete('Authorization');h.set('apikey',key);return fetch(input,{...init,headers:h});}}});
 const {data:result,error}=await client.rpc('shared_collector_gallery',{token:data.token});if(error)throw error;return result;
});
