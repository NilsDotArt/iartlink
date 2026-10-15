import {useState} from 'react';
import {Heart} from 'lucide-react';
import {Link} from '@tanstack/react-router';
import {toast} from 'sonner';
import {supabase} from '@/integrations/supabase/client';
import {useAuth} from '@/hooks/use-auth';
import {getStripeEnvironment} from '@/lib/stripe';
import {Button} from '@/components/ui/button';
export function SaveArt({id,source}:{id:string;source:'portfolio'|'exhibition'}){const {user}=useAuth();const [saved,setSaved]=useState(false);return user?<Button variant="ghost" size="sm" aria-label="Save artwork to favourites" onClick={async()=>{const {error}=await supabase.from('collector_items').insert({user_id:user.id,artwork_id:id,source,environment:getStripeEnvironment()});if(error&&error.code!=='23505')toast.error(error.message);else{setSaved(true);toast.success('Saved to favourites');}}}><Heart fill={saved?'currentColor':'none'}/>{saved?'Saved':'Save'}</Button>:<Link to="/auth" search={{next:'/my-galleries'}} className="mt-2 inline-block text-sm underline">Sign in to save</Link>;}
