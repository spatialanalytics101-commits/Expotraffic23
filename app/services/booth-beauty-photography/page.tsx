import Link from 'next/link';
import { buildMetadata, serviceSchema, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs, CTABand } from '@/components/UI';

export const metadata = buildMetadata({
  title: 'Booth Beauty Photography Las Vegas — Tradeshow Exhibitor',
  description: 'Professional booth photography that captures your tradeshow investment at its best. Wide, detail, and lifestyle shots for press kits and next-year marketing.',
  path: '/services/booth-beauty-photography',
});

export default function BoothBeautyPage() {
  const trail = [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: 'Booth beauty photography', path: '/services/booth-beauty-photography' }];
  return (
    <>
      <JsonLd data={[breadcrumbSchema(trail), serviceSchema({ name: 'Booth Beauty Photography', description: 'Professional tradeshow booth photography in Las Vegas.', path: '/services/booth-beauty-photography', priceLow: 1200 })]} />
      <section className="bg-ink-50 pb-20 pt-16 lg:pb-32 lg:pt-20">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <Breadcrumbs trail={trail} />
          <div className="mt-10 max-w-3xl">
            <h1 className="font-serif text-display-xl text-ink-900">Booth <em className="italic text-amber-500">beauty</em> photography.</h1>
            <p className="mt-6 text-xl leading-relaxed text-ink-700">Your booth represents a six or seven-figure investment. Booth beauty photography captures it at its best — wide environmental shots, product details, and lifestyle imagery for press kits, post-show reports, and next year's marketing.</p>
            <div className="mt-8"><Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-medium text-ink-50 hover:bg-amber-500">Get a quote →</Link></div>
          </div>
        </div>
      </section>
      <CTABand headline="Capture your booth investment at its best." primary={{ label: 'Get a quote', href: '/contact' }} />
    </>
  );
}
