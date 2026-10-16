import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useSuspenseQuery, queryOptions } from '@tanstack/react-query';
import { listExhibitionCalls } from '@/utils/exhibition-calls.functions';
import { currentCalls, CALLS_QUERY_KEY } from '@/lib/exhibition-calls';
import { Countdown } from '@/components/motion';
import { Button } from '@/components/ui/button';
import { formatUsd, BASE_FEE_CENTS, INCLUDED_IMAGES, EXTRA_IMAGE_CENTS } from '@/lib/pricing';
import abstraction from '@/assets/category-painting.jpg';
import figurativeAsset from '@/assets/call-figurative.jpg.asset.json';
const figurative = figurativeAsset.url;

export const exhibitionCallsOptions = queryOptions({ queryKey: CALLS_QUERY_KEY, queryFn: () => listExhibitionCalls(), staleTime: 60000 });

export function ExhibitionCalls() {
  const { data } = useSuspenseQuery(exhibitionCallsOptions);
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => { setNow(Date.now()); const timer = setInterval(() => setNow(Date.now()), 60000); return () => clearInterval(timer); }, []);
  const calls = currentCalls(data, now ?? 0);
  return calls.map((call, index) => {
    const inverse = index % 2 === 0;
    const fallback = call.id === 'aefef491-5c37-4d02-93dd-c082f99aa002' ? figurative : abstraction;
    return <section key={call.id} data-section-anchor data-call-id={call.id} className={`home-chapter py-20 md:py-28 ${inverse ? 'bg-foreground text-background' : 'bg-paper-white text-foreground'}`}>
      <div className="mx-auto grid w-full max-w-6xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <p className={`section-label ${inverse ? 'section-label-inverse' : ''}`}>Now accepting entries</p>
          <h2 className="section-heading mt-3 break-words">{call.name}</h2>
          <p className={`mt-6 max-w-lg font-serif text-3xl leading-tight ${inverse ? 'text-gold' : 'text-gold-ink'}`}>Your perspective. A new audience.</p>
          <p className="mt-5 max-w-lg whitespace-pre-line leading-relaxed opacity-80">{call.description}</p>
          <div className={`mt-8 grid gap-5 border-y py-6 sm:grid-cols-3 ${inverse ? 'border-background/20' : 'border-border'}`}>
            {[['Selected by a jury', 'An exhibition built around exceptional work.'], ['Celebrate your work', 'Best of Show and Merit Award recognition.'], ['Connect directly', 'Meet art lovers. No sales commission.']].map(([title, text]) => <div key={title}><h3 className={`font-serif text-2xl ${inverse ? 'text-gold' : 'text-gold-ink'}`}>{title}</h3><p className="mt-2 text-sm leading-relaxed opacity-80">{text}</p></div>)}
          </div>
          <p className="mt-6 opacity-80">Entry is {formatUsd(BASE_FEE_CENTS)} for up to {INCLUDED_IMAGES} works, {formatUsd(EXTRA_IMAGE_CENTS)} for each additional image.</p>
          <Button asChild size="lg" className={`btn-cta mt-6 ${inverse ? '' : 'btn-cta-on-white'}`}><Link to="/submit" search={{ call: call.id }}>Apply now</Link></Button>
          <p className="mt-4 text-sm opacity-70">International Art Showcase · Opens <time dateTime={call.starts_at}>{new Date(call.starts_at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })}</time></p>
        </div>
        <div>
          <figure className="mb-8">
            <img src={call.image_url || fallback} alt={call.name} width={1024} height={1024} loading="lazy" className="aspect-[4/3] w-full object-contain" />
            <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-xs opacity-70"><span>{call.name}</span><span>{call.image_path ? 'Exhibition call image' : 'Illustrative artwork · not a competition entry'}</span></figcaption>
          </figure>
          <p className={`section-label mb-2 ${inverse ? 'section-label-inverse' : ''}`}>Submission deadline</p>
          <p className="mb-6 text-sm opacity-80"><time dateTime={call.submission_deadline}>{new Date(call.submission_deadline).toLocaleString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })} UTC</time></p>
          <div className="call-countdown"><div><Countdown to={new Date(call.submission_deadline)} /></div></div>
        </div>
      </div>
    </section>;
  });
}