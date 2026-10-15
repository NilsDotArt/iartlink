export const PLANS = [
 { id: 'ias_collector', name: 'Collector', audience: 'collector', monthly: 800, level: 1, features: ['Unlimited curated galleries', 'Share your exhibitions', 'Private artwork notes', 'Saved searches & new-work alerts', 'Private collection catalogue', 'Room previews'] },
 { id: 'ias_collector_circle', name: 'Collector Circle', audience: 'collector', monthly: 2000, level: 2, features: ['Everything in Collector', 'Virtual artist conversations', 'Curator-led sessions', 'Quarterly personal artwork shortlist'] },
 { id: 'ias_portfolio', name: 'Portfolio', audience: 'artist', monthly: 1200, level: 1, features: ['Up to 30 artworks', 'Organised collections', 'Visitor insights', 'Shareable portfolio address'] },
 { id: 'ias_studio', name: 'Studio', audience: 'artist', monthly: 2500, level: 2, features: ['Up to 100 artworks', 'Everything in Portfolio', 'Artist video', 'Downloadable portfolio sheets', 'Custom-domain support'] },
] as const;
export type Audience = 'collector' | 'artist';
export function planForPrice(price: string) { return PLANS.find(p => price === `${p.id}_monthly` || price === `${p.id}_yearly`); }
export function activeMembership(s: {status:string;current_period_end:string|null}, now=Date.now()) { const future=s.current_period_end===null || Date.parse(s.current_period_end)>now; return (['active','trialing','past_due'].includes(s.status)&&future)||(s.status==='canceled'&&s.current_period_end!==null&&future); }
export function portfolioLimit(level:number) { return level>=2 ? 100 : level===1 ? 30 : 5; }
export function yearlyAmount(monthly:number) { return monthly*10; }
