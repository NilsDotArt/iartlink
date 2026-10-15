import {createFileRoute,Link} from '@tanstack/react-router';
import {useQuery} from '@tanstack/react-query';
import {supabase} from '@/integrations/supabase/client';
import {fetchArtist,priceLabel} from '@/lib/portfolio';
import {useMembership} from '@/hooks/use-membership';
import {Button} from '@/components/ui/button';
import {Download} from 'lucide-react';
import {pageHead} from '@/lib/page-head';
export const Route=createFileRoute('/_authenticated/portfolio-export')({head:()=>pageHead('Download artist portfolio','Create a printable PDF of your artist portfolio.'),component:Export});
function Export(){const m=useMembership();const q=useQuery({queryKey:['portfolio-export'],enabled:m.level('artist')>=2,queryFn:async()=>{const {data:{user}}=await supabase.auth.getUser();if(!user)throw new Error('Sign in required');return fetchArtist(user.id);}});if(m.level('artist')<2)return <main className="p-12"><Link to="/artist-membership">Portfolio downloads are included in Studio.</Link></main>;return <main className="portfolio-print mx-auto max-w-5xl px-6 py-16"><div className="print:hidden"><Button className="btn-cta mb-8" onClick={()=>window.print()}><Download/>Print / save PDF</Button></div><h1 className="section-heading">{q.data?.profile?.display_name??'Artist portfolio'}</h1><p className="mt-6 whitespace-pre-line">{q.data?.profile?.statement}</p><p className="mt-4 text-sm">{q.data?.profile?.contact_email} · {q.data?.profile?.website}</p><div className="mt-10 grid gap-10 sm:grid-cols-2">{q.data?.works.map(w=><figure key={w.id} className="break-inside-avoid">{w.url&&<img src={w.url} alt={w.title} className="aspect-square w-full object-contain"/>}<figcaption className="mt-3"><h2 className="text-2xl">{w.title}</h2><p>{w.year} · {w.media} · {w.dimensions}</p><p>{priceLabel(w)}</p></figcaption></figure>)}</div></main>;}
