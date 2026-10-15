import type Stripe from 'stripe';
import { planForPrice } from '@/lib/membership';
import type { StripeEnv } from '@/lib/stripe.server';
export async function syncMembership(subscription: Stripe.Subscription, environment:StripeEnv) {
 const userId=subscription.metadata['userId']; const item=subscription.items.data[0];
 if (!userId || !item) throw new Error('Missing membership owner or price');
 const priceId=item.price.lookup_key || item.price.metadata['lovable_external_id'] || item.price.id;
 const plan=planForPrice(priceId); if (!plan) return;
 const {supabaseAdmin}=await import('@/integrations/supabase/client.server');
 const {error}=await supabaseAdmin.from('subscriptions').upsert({user_id:userId,stripe_subscription_id:subscription.id,stripe_customer_id:typeof subscription.customer==='string'?subscription.customer:subscription.customer.id,product_id:typeof item.price.product==='string'?item.price.product:item.price.product.id,price_id:priceId,audience:plan.audience,status:subscription.status,current_period_start:new Date(item.current_period_start*1000).toISOString(),current_period_end:new Date(item.current_period_end*1000).toISOString(),cancel_at_period_end:subscription.cancel_at_period_end,environment,updated_at:new Date().toISOString()},{onConflict:'stripe_subscription_id'});
 if(error) throw error;
}
