import {createFileRoute} from '@tanstack/react-router';
import {Plans} from '@/components/membership/Plans';
import {pageHead} from '@/lib/page-head';
export const Route=createFileRoute('/collector-membership')({head:()=>pageHead('Collector memberships','Curate your own art galleries, discover new artists and join a personal collecting community.'),component:()=> <main className="mx-auto max-w-6xl px-6 py-16"><p className="section-label">For collectors</p><h1 className="section-heading mt-3">Your eye. Your collection.</h1><p className="mt-6 max-w-2xl text-lg text-muted-foreground">Build a gallery around what moves you. Keep discoveries close, share your perspective and connect with the people behind the work.</p><Plans audience="collector"/></main>});
