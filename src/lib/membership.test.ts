import {describe,it,expect} from 'vitest';
import {PLANS,yearlyAmount,portfolioLimit,activeMembership} from './membership';
describe('membership rules',()=>{
 it('collector is $8 per month',()=>expect(PLANS.find(p=>p.id==='ias_collector')?.monthly).toBe(800));
 it('circle is $20 per month',()=>expect(PLANS.find(p=>p.id==='ias_collector_circle')?.monthly).toBe(2000));
 it('portfolio is $12 per month',()=>expect(PLANS.find(p=>p.id==='ias_portfolio')?.monthly).toBe(1200));
 it('studio is $25 per month',()=>expect(PLANS.find(p=>p.id==='ias_studio')?.monthly).toBe(2500));
 it('annual costs ten months',()=>expect(yearlyAmount(800)).toBe(8000));
 it('starter permits five works',()=>expect(portfolioLimit(0)).toBe(5));
 it('portfolio permits thirty works',()=>expect(portfolioLimit(1)).toBe(30));
 it('studio permits one hundred works',()=>expect(portfolioLimit(2)).toBe(100));
 it('cancelled access continues through paid period',()=>expect(activeMembership({status:'canceled',current_period_end:'2026-11-01T00:00:00Z'},Date.parse('2026-10-15'))).toBe(true));
 it('cancelled access expires at paid period end',()=>expect(activeMembership({status:'canceled',current_period_end:'2026-11-01T00:00:00Z'},Date.parse('2026-11-01'))).toBe(false));
});
