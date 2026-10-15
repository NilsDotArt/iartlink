import {createFileRoute,Link} from '@tanstack/react-router';
import {useState} from 'react';
import {EmbeddedCheckoutProvider,EmbeddedCheckout} from '@stripe/react-stripe-js';
import {membershipCheckout} from '@/utils/memberships.functions';
import {getStripe,getStripeEnvironment} from '@/lib/stripe';
import {planForPrice} from '@/lib/membership';
import {PaymentTestModeBanner} from '@/components/PaymentTestModeBanner';
import {pageHead} from '@/lib/page-head';
export const Route=createFileRoute('/_authenticated/membership-checkout')({validateSearch:(s:Record<string,unknown>)=>({price:typeof s['price']==='string'?s['price']:''}),head:()=>pageHead('Membership checkout','Secure membership payment for International Art Showcase.'),component:Checkout});
function Checkout(){const {price}=Route.useSearch();const plan=planForPrice(price);const [error,setError]=useState('');if(!plan)return <main className="p-10">Choose a membership first. <Link to="/collector-membership">View plans</Link></main>;return <main className="mx-auto max-w-4xl px-6 py-16"><PaymentTestModeBanner/><h1 className="section-heading my-8">Join {plan.name}</h1><p className="mb-6 text-muted-foreground">{price.endsWith('yearly')?'Annual':'Monthly'} recurring membership. Cancel at any time; access continues until the end of your paid period.</p>{error&&<p role="alert" className="mb-6 text-destructive">{error}</p>}<EmbeddedCheckoutProvider stripe={getStripe()} options={{fetchClientSecret:async()=>{const r=await membershipCheckout({data:{priceId:price,environment:getStripeEnvironment(),returnUrl:`${window.location.origin}/billing?session_id={CHECKOUT_SESSION_ID}`}});if('error'in r){setError(r.error);throw new Error(r.error);}return r.clientSecret;}}}><EmbeddedCheckout/></EmbeddedCheckoutProvider></main>;}
