import Link from 'next/link';
import { buildMetadata, serviceSchema, faqSchema, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs, CTABand, FAQSection, QuickContactForm } from '@/components/UI';

export const metadata = buildMetadata({
  title: 'Corporate & In-Office Headshots Las Vegas — ExpoTraffic',
  description:
    'Professional in-office headshot days for Las Vegas companies. Studio-quality lighting, real-time AI retouching, 15–20 guests per hour. $3,500/day. Onboarding classes, annual brand refreshes, distributed teams.',
  path: '/services/corporate-headshots',
  keywords: [
    'corporate headshots Las Vegas',
    'in-office headshot photography',
    'team headshots Las Vegas',
    'company headshot day',
    'onboarding headshots Las Vegas',
  ],
});

const FAQS = [
  {
    q: 'How many people can you photograph in a day?',
    a: 'Typically 15–20 guests per hour with individual coaching and full AI retouching. A full 8-hour day can accommodate 80–100 team members.',
  },
  {
    q: 'What space do you need in our office?',
    a: 'A conference room or open area roughly 10×12 feet is ideal. We bring everything — lighting, backdrop, and workstation — and leave the space exactly as we found it.',
  },
  {
    q: 'When do employees receive their photos?',
    a: 'Within minutes of each session. Every image goes through real-time AI retouching before delivery. Each team member receives a personalized email with a link to their private gallery of retouched high-resolution headshots before the end of the day.',
  },
  {
    q: 'Do you offer consistent results across a distributed team?',
    a: 'Yes — the same lighting setup, backdrop, and retouching pipeline travels with us. Teams across multiple offices or cities get consistent, professionally matched headshots.',
  },
  {
    q: 'Can we book this for an onboarding class?',
    a: 'Absolutely. In-office headshot days are ideal for new-hire cohorts, annual brand refreshes, and any situation where you need consistent professional headshots across a roster.',
  },
];

export default function CorporateHeadshotsPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Corporate headshots', path: '/services/corporate-headshots' },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(trail),
          serviceSchema({
            name: 'Corporate & In-Office Headshot Photography',
            description: 'In-office headshot days for Las Vegas companies and distributed teams — studio-quality setup, real-time AI retouching, instant delivery.',
            path: '/services/corporate-headshots',
            priceLow: 3500,
            priceHigh: 7000,
          }),
          faqSchema(FAQS),
        ]}
      />

      {/* HERO */}
      <section className="bg-ink-50 pb-20 pt-16 lg:pb-32 lg:pt-20">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <Breadcrumbs trail={trail} />
          <div className="mt-10 grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Las Vegas · Out-of-market on request</div>
              <h1 className="mt-4 font-serif text-display-xl text-ink-900">
                In-office headshot <em className="italic text-amber-500">day</em>.
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink-700">
                Studio-quality headshots in your own conference room. Ideal for onboarding classes, annual brand refreshes, and teams that need consistent headshots across a distributed roster — without the cost of sending everyone to a studio.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-medium text-ink-50 hover:bg-amber-500"
                >
                  Book a headshot day <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-2 rounded-full border border-ink-900/20 px-7 py-3.5 text-sm font-medium text-ink-900 hover:border-amber-500 hover:text-amber-600"
                >
                  See day rates
                </Link>
              </div>
            </div>
            <aside>
              <div className="rounded-2xl border border-ink-900/10 bg-ink-100/40 p-8">
                <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Request a quote</div>
                <div className="mt-6"><QuickContactForm compact /></div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* METRICS */}
      <section className="border-y border-ink-900/10 bg-ink-100/40 py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-px bg-ink-900/10 sm:grid-cols-3">
            {[
              ['15–20', 'Guests per hour'],
              ['Minutes', 'Gallery delivery time'],
              ['1 room', 'All you need'],
            ].map(([n, l]) => (
              <div key={l} className="bg-ink-50 px-8 py-10">
                <div className="font-serif text-4xl text-ink-900">{n}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.15em] text-ink-500">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT'S INCLUDED */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">What&rsquo;s included</div>
              <h2 className="mt-4 font-serif text-display-lg text-ink-900">
                Same quality as the tradeshow activation.
              </h2>
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-ink-700">
              <p>
                The in-office headshot day uses the same professional lighting rig, backdrop, and retouching pipeline as a major conference headshot lounge. Your team gets the same quality output as the guests at a CES or NAB Show activation — in your own building.
              </p>
              <ul className="space-y-3">
                {[
                  'Studio-quality lighting setup in your conference room or open space',
                  'Professional backdrop (standard neutral gray)',
                  'Real-time AI retouching on every image, included',
                  'Private gallery delivery within minutes of each session',
                  'Retouched hi-res files ready for LinkedIn, company website, email signatures',
                  'All equipment — we bring everything and leave nothing behind',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-1.5 text-amber-500">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="border-t border-ink-900/10 bg-ink-100/40 py-24">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <h2 className="font-serif text-display text-ink-900">Who books an in-office day.</h2>
          <div className="mt-12 grid gap-px border-y border-ink-900/10 bg-ink-900/10 md:grid-cols-3">
            {[
              ['Onboarding cohorts', 'New hire classes leave their first week with a professional headshot and a branded LinkedIn asset. Sets the tone from day one.'],
              ['Annual brand refreshes', 'Consistent, modern headshots across the full team — replacing the patchwork of photos from different years, different backgrounds, different phones.'],
              ['Distributed teams', 'We travel to multiple offices to deliver matched headshots across a distributed roster. Same setup, same backdrop, same retouching.'],
            ].map(([title, desc]) => (
              <div key={title} className="bg-ink-50 p-8">
                <h3 className="font-serif text-xl text-ink-900">{title}</h3>
                <p className="mt-3 text-sm text-ink-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="border-t border-ink-900/10 py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="max-w-xl rounded-2xl border border-amber-500 bg-ink-50 p-8 ring-2 ring-amber-500/30">
            <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Las Vegas</div>
            <div className="mt-2 font-serif text-4xl text-ink-900">$3,500<span className="text-xl">/day</span></div>
            <div className="mt-1 text-sm text-ink-500">Per photographer · All-inclusive</div>
            <p className="mt-4 text-sm text-ink-600">Out-of-market: quoted individually. Contact us with your city, headcount, and dates.</p>
            <div className="mt-8">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-medium text-ink-50 hover:bg-amber-500">
                Book a headshot day <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQSection items={FAQS} title="In-office headshots — FAQ" />

      <CTABand
        headline="Bring the studio to your office."
        sub="Tell us your headcount, city, and preferred dates. We&rsquo;ll reply within one business day."
        primary={{ label: 'Book a headshot day', href: '/contact' }}
        secondary={{ label: 'See all services', href: '/services' }}
      />
    </>
  );
}
