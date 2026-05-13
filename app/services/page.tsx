import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';
import { ServiceCard, CTABand } from '@/components/UI';

export const metadata = buildMetadata({
  title: 'Services — Tradeshow Headshot Activation & Event Photography',
  description: 'ExpoTraffic offers tradeshow headshot activations, SKO photography, corporate in-office headshot days, event photography, and food photography in Las Vegas and nationwide.',
  path: '/services',
});

const SERVICES = [
  { title: 'Tradeshow Headshot Activation', description: '250+ opt-in leads per day. A professionally lit studio inside your booth, instant delivery, clean CSV export.', href: '/services/tradeshow-headshot-activation', price: 'From $5,000/day LV' },
  { title: 'Conference Headshot Booth', description: 'A premium attendee perk for associations and conferences — the most-talked-about activation at your show.', href: '/services/conference-headshot-booth', price: 'From $6,500/day' },
  { title: 'SKO Headshots', description: 'Give your entire sales team a LinkedIn-ready headshot at your next sales kickoff. 80+ guests per photographer per day.', href: '/services/sko-sales-kickoff-headshots', price: 'From $4,500/day LV' },
  { title: 'Corporate / In-Office Headshots', description: 'Studio-quality headshots in your conference room. Ideal for onboarding classes, annual brand refreshes, and distributed teams.', href: '/services/corporate-headshots', price: 'From $3,500/day LV' },
  { title: 'Event Photography', description: 'Full-event coverage — keynotes, breakouts, networking, and candid floor photography with same-day delivery.', href: '/services/event-photography', price: 'Custom quote' },
  { title: 'Food Photography', description: 'Menu, editorial, and delivery-platform photography for Las Vegas restaurants and hospitality brands.', href: '/services/food-photography', price: 'From $1,500/day' },
];

export default function ServicesPage() {
  return (
    <>
      <section className="bg-ink-50 py-20 lg:py-28">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <h1 className="font-serif text-display-xl text-ink-900">
            Every service <em className="italic text-amber-500">ExpoTraffic</em> offers.
          </h1>
          <p className="mt-6 max-w-2xl text-xl text-ink-700">
            Tradeshow headshot activations are our core. But we also run SKOs, in-office headshot days, full-event coverage, and food photography — all with the same quality standard.
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => <ServiceCard key={s.href} {...s} />)}
          </div>
        </div>
      </section>
      <CTABand headline="Not sure which service fits your event?" sub="Tell us what you're trying to accomplish and we'll recommend the right format." primary={{ label: 'Contact us', href: '/contact' }} />
    </>
  );
}
