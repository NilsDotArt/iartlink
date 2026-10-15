import {createFileRoute} from '@tanstack/react-router';
import {Plans} from '@/components/membership/Plans';
import {pageHead} from '@/lib/page-head';
export const Route=createFileRoute('/artist-membership')({head:()=>pageHead('Artist memberships','Grow a jury-approved portfolio with collections, insights and studio tools.'),component:()=> <main className="mx-auto max-w-6xl px-6 py-16"><p className="section-label">For artists</p><h1 className="section-heading mt-3">A home for your practice.</h1><p className="mt-6 max-w-2xl text-lg text-muted-foreground">Present your work with care, tell your story and build relationships with collectors. Every public portfolio remains jury-approved.</p><Plans audience="artist"/></main>});
