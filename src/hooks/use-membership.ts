import {useQuery} from '@tanstack/react-query';
import {membershipState} from '@/utils/memberships.functions';
import {getStripeEnvironment} from '@/lib/stripe';
import {activeMembership,planForPrice,type Audience} from '@/lib/membership';
export function useMembership(){const environment=getStripeEnvironment();const query=useQuery({queryKey:['memberships',environment],queryFn:()=>membershipState({data:{environment}})});const level=(audience:Audience)=>Math.max(0,...(query.data??[]).filter(s=>s.audience===audience&&activeMembership(s)).map(s=>planForPrice(s.price_id)?.level??0));return {...query,environment,level};}
