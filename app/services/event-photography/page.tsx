import Link from 'next/link';
import { buildMetadata, serviceSchema, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs, CTABand } from '@/components/UI';

export const metadata = buildMetadata({
  title: 'Event Photography Las Vegas — Tradeshow & Conference Coverage',
  description: 'Full-event photography coverage for tradeshows and conferences in Las Vegas. Keynotes, breakouts, networking, and candid floor coverage with same-day delivery.',
  path: '/services/event-photography',
});

export default function EventPhotographyPage() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: 'Event photography', path: '/services/event-photography' }];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(trail), serviceSchema({ name: 'Event Photography', description: 'Full-event tradeshow and conference photography in Las Vegas.', path: '/services/event-photography', priceLow: 2500 })]} />
      <section className="bg-ink-50 pb-20 pt-16 lg:pb-32 lg:pt-20">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <Breadcrumbs trail={trail} />
          <div className="mt-10 max-w-3xl">
            <h1 className="font-serif text-display-xl text-ink-900">Event <em className="italic text-amber-500">photography</em>.</h1>
            <p className="mt-6 text-xl leading-relaxed text-ink-700">Full-coverage event photography for tradeshows and conferences — keynotes, breakouts, networking receptions, and candid floor coverage. Las Vegas-based, available nationwide.</p>
            <div className="mt-8"><Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-medium text-ink-50 hover:bg-amber-500">Get a quote →</Link></div>
          </div>
        </div>
      </section>
      <CTABand headline="Need full-event coverage at your next show?" primary={{ label: 'Get a quote', href: '/contact' }} />
    </>
  );
}
