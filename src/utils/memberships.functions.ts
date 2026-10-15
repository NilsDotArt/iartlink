import {createServerFn} from '@tanstack/react-start';
import {requireSupabaseAuth} from '@/integrations/supabase/auth-middleware';
import {PLANS,planForPrice,activeMembership} from '@/lib/membership';
import {createStripeClient,getStripeErrorMessage,type StripeEnv} from '@/lib/stripe.server';
import {resolveOrCreateCustomer} from '@/utils/payments.functions';
const validate=(d:{environment:StripeEnv})=>{if(d.environment!=='sandbox'&&d.environment!=='live')throw new Error('Invalid environment');return d;};
export const membershipState=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(validate).handler(async({data,context})=>{
 const {data:rows,error}=await context.supabase.from('subscriptions').select('*').eq('user_id',context.userId).eq('environment',data.environment).order('created_at',{ascending:false}); if(error)throw error;return rows??[];
});
export const membershipCheckout=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((d:{environment:StripeEnv;priceId:string;returnUrl:string})=>{validate(d);if(!planForPrice(d.priceId))throw new Error('Unknown plan');if(!/^https?:\/\//.test(d.returnUrl))throw new Error('Invalid return address');return d;}).handler(async({data,context})=>{
 try {const plan=planForPrice(data.priceId);if(!plan)return {error:'Unknown plan'};
 const stripe=createStripeClient(data.environment);const {data:{user}}=await context.supabase.auth.getUser();
 const customer=await resolveOrCreateCustomer(stripe,{userId:context.userId,...(user?.email?{email:user.email}:{})});
 const existing=await stripe.subscriptions.list({customer,status:'all',limit:100});
 for(const s of existing.data){const i=s.items.data[0];if(i&&planForPrice(i.price.lookup_key||i.price.metadata['lovable_external_id']||'')?.audience===plan.audience&&['active','trialing','past_due','incomplete'].includes(s.status))return {error:'You already have a membership for this audience. Manage or change it under Billing.'};}
 const prices=await stripe.prices.list({lookup_keys:[data.priceId],active:true});const price=prices.data[0];if(!price)throw new Error('Membership price not found');
 const session=await stripe.checkout.sessions.create({mode:'subscription',ui_mode:'embedded_page',line_items:[{price:price.id,quantity:1}],customer,return_url:data.returnUrl,metadata:{userId:context.userId},subscription_data:{metadata:{userId:context.userId,audience:plan.audience}}},{idempotencyKey:`membership-${context.userId}-${data.priceId}-${Math.floor(Date.now()/300000)}`});
 if(!session.client_secret)throw new Error('Missing payment form');return {clientSecret:session.client_secret};
 }catch(e){return {error:getStripeErrorMessage(e)};}
});
export const reconcileMembership=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((d:{environment:StripeEnv;sessionId?:string})=>{validate(d);return d;}).handler(async({data,context})=>{
 try{const stripe=createStripeClient(data.environment);const {syncMembership}=await import('@/utils/membership-sync.server');
 if(data.sessionId){const session=await stripe.checkout.sessions.retrieve(data.sessionId);if(session.metadata?.['userId']!==context.userId)throw new Error('Payment does not belong to your account');if(session.subscription){const s=await stripe.subscriptions.retrieve(typeof session.subscription==='string'?session.subscription:session.subscription.id);await syncMembership(s,data.environment);}}
 else {const {data:rows}=await context.supabase.from('subscriptions').select('stripe_subscription_id').eq('user_id',context.userId).eq('environment',data.environment);for(const row of rows??[]){await syncMembership(await stripe.subscriptions.retrieve(row.stripe_subscription_id),data.environment);}}
 return {ok:true};}catch(e){return {error:getStripeErrorMessage(e)};}
});
export const manageMembership=createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator((d:{environment:StripeEnv;subscriptionId:string;action:'cancel'|'resume'|'change'|'portal';priceId?:string;returnUrl?:string})=>{validate(d);return d;}).handler(async({data,context})=>{
 try{const {data:row}=await context.supabase.from('subscriptions').select('*').eq('user_id',context.userId).eq('environment',data.environment).eq('stripe_subscription_id',data.subscriptionId).single();if(!row)throw new Error('Membership not found');const stripe=createStripeClient(data.environment);
 if(data.action==='portal'){const portal=await stripe.billingPortal.sessions.create({customer:row.stripe_customer_id,...(data.returnUrl?{return_url:data.returnUrl}:{})});return {url:portal.url};}
 const sub=await stripe.subscriptions.retrieve(row.stripe_subscription_id);const item=sub.items.data[0];if(!item)throw new Error('Missing subscription item');
 if(data.action==='cancel'||data.action==='resume'){if(sub.schedule){await stripe.subscriptionSchedules.release(typeof sub.schedule==='string'?sub.schedule:sub.schedule.id);}await stripe.subscriptions.update(sub.id,{cancel_at_period_end:data.action==='cancel'});}
 else {const target=planForPrice(data.priceId??'');const current=planForPrice(row.price_id);if(!target||!current||target.audience!==current.audience)throw new Error('Choose a plan for the same audience');if(!activeMembership(row))throw new Error('Start a new membership');const prices=await stripe.prices.list({lookup_keys:[data.priceId??''],active:true});const price=prices.data[0];if(!price)throw new Error('Price not found');if(data.priceId===row.price_id)throw new Error('Already on this plan');
 if(sub.schedule)await stripe.subscriptionSchedules.release(typeof sub.schedule==='string'?sub.schedule:sub.schedule.id);
 if(target.level>current.level){await stripe.subscriptions.update(sub.id,{items:[{id:item.id,price:price.id}],proration_behavior:'always_invoice',payment_behavior:'pending_if_incomplete'});}
 else {const schedule=await stripe.subscriptionSchedules.create({from_subscription:sub.id});await stripe.subscriptionSchedules.update(schedule.id,{end_behavior:'release',phases:[{start_date:item.current_period_start,end_date:item.current_period_end,items:[{price:item.price.id,quantity:1}]},{items:[{price:price.id,quantity:1}],proration_behavior:'none'}]});}}
 const {syncMembership}=await import('@/utils/membership-sync.server');await syncMembership(await stripe.subscriptions.retrieve(sub.id),data.environment);return {ok:true};
 }catch(e){return {error:getStripeErrorMessage(e)};}
});
