import Link from 'next/link';
import { buildMetadata, breadcrumbSchema, faqSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs, CTABand, FAQSection } from '@/components/UI';

export const metadata = buildMetadata({
  title: 'Pricing — Tradeshow Headshot Activation & Event Photography',
  description:
    'Pricing for tradeshow headshot activations, SKO headshots, conference headshot booths, and corporate headshots in Las Vegas. Transparent day rates, custom quotes.',
  path: '/pricing',
  keywords: [
    'tradeshow headshot activation pricing',
    'headshot booth pricing',
    'Las Vegas event photography pricing',
    'SKO headshot cost',
    'conference headshot booth cost',
  ],
});

const FAQS = [
  {
    q: 'What\'s included in the day rate?',
    a: 'All-inclusive means all-inclusive. Steven Fogarty as lead photographer, studio-quality lighting rig, professional backdrop, HeadshotTools registration and gallery platform branded with your logo, real-time AI retouching on every image, clean .CSV lead export at close of show, Styling Ambassador, and all equipment. No surprise line items.',
  },
  {
    q: 'What\'s typically included in a quote?',
    a: 'The day rate covers everything on-site. Out-of-market rates include flight, cargo, meals, and local transport. If Steven is responsible for lodging, that is added to the quote individually.',
  },
  {
    q: 'Are there extras we should budget for?',
    a: 'Add-ons include a second photographer (approximately doubles the day rate — recommended for SKOs and large booths) and Advanced Retouching (~$19/image, pre-paid by sponsor or guest-selectable in gallery). Show-services labor (rigging, drayage) billed by the venue directly.',
  },
  {
    q: 'What are the deposit and payment terms?',
    a: '50% deposit upon booking. Balance due approximately two weeks before the event. Terms are flexible — ask.',
  },
  {
    q: 'Do you offer multi-show discounts?',
    a: 'Yes — clients who book 3+ events with us in a calendar year get preferred pricing and priority scheduling for CES, NAB, and other peak-season shows.',
  },
];

export default function PricingPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Pricing', path: '/pricing' },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema(trail), faqSchema(FAQS)]} />

      <section className="bg-ink-50 pb-20 pt-16 lg:pb-24 lg:pt-20">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <Breadcrumbs trail={trail} />
          <div className="mt-10 max-w-3xl">
            <h1 className="font-serif text-display-xl text-ink-900">
              Transparent <em className="italic text-amber-500">day rates</em>.
            </h1>
            <p className="mt-8 text-xl leading-relaxed text-ink-700">
              No packages, no tiers, no surprises. A flat day rate covers everything. Tell us your show, dates, and city — we&rsquo;ll send a firm quote within 24 hours.
            </p>
          </div>
        </div>
      </section>

      {/* ========== RATE CARDS ========== */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">

            {/* Trade Show LV */}
            <div className="flex flex-col rounded-2xl border border-amber-500 bg-ink-50 p-8 ring-2 ring-amber-500/40">
              <div className="mb-4 inline-block self-start rounded-full bg-amber-500 px-3 py-1 text-xs font-medium uppercase tracking-wider text-ink-900">
                Most booked
              </div>
              <h2 className="font-serif text-2xl text-ink-900">Trade Show Headshot Lounge</h2>
              <div className="mt-1 text-xs uppercase tracking-[0.15em] text-amber-500">Las Vegas</div>
              <div className="mt-3 font-serif text-4xl text-ink-900">$5,000<span className="text-xl">/day</span></div>
              <div className="mt-2 text-sm text-ink-500">Standard 3-day convention: $15,000 · All-inclusive</div>
              <ul className="mt-8 flex-1 space-y-3 border-t border-ink-900/10 pt-6 text-sm text-ink-700">
                {[
                  'Steven Fogarty as lead photographer',
                  'Studio-quality lighting + professional backdrop',
                  'HeadshotTools registration & gallery (branded)',
                  'Real-time AI retouching on every image',
                  'Styling Ambassador',
                  'Clean .CSV lead export at close of show',
                  'All equipment',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-0.5 text-amber-500">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/contact" className="inline-flex w-full items-center justify-between rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-ink-50 hover:bg-amber-500">
                  Get a quote <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Trade Show National */}
            <div className="flex flex-col rounded-2xl border border-ink-900/10 bg-ink-50 p-8">
              <h2 className="font-serif text-2xl text-ink-900">Trade Show Headshot Lounge</h2>
              <div className="mt-1 text-xs uppercase tracking-[0.15em] text-amber-500">National</div>
              <div className="mt-3 font-serif text-4xl text-ink-900">$6,000<span className="text-xl">/day</span></div>
              <div className="mt-2 text-sm text-ink-500">Standard 3-day convention: $18,000</div>
              <p className="mt-4 text-sm text-ink-600">Assumes hotel accommodation provided or comped by show producer. If Steven is responsible for lodging, rate is higher — quote individually. All other inclusions same as Las Vegas.</p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-ink-900/10 pt-6 text-sm text-ink-700">
                {[
                  'Flight, cargo, meals, local transport included',
                  'All Las Vegas inclusions apply',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-0.5 text-amber-500">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/contact" className="inline-flex w-full items-center justify-between rounded-full border border-ink-900/20 px-6 py-3 text-sm font-medium text-ink-900 hover:border-amber-500 hover:text-amber-600">
                  Get a quote <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* SKO LV */}
            <div className="flex flex-col rounded-2xl border border-ink-900/10 bg-ink-50 p-8">
              <h2 className="font-serif text-2xl text-ink-900">Sales Kickoff (SKO)</h2>
              <div className="mt-1 text-xs uppercase tracking-[0.15em] text-amber-500">Las Vegas · per photographer</div>
              <div className="mt-3 font-serif text-4xl text-ink-900">$4,500<span className="text-xl">/day</span></div>
              <div className="mt-2 text-sm text-ink-500">National: $4,900/day per photographer</div>
              <p className="mt-4 text-sm text-ink-600">Plan for approximately 80 guests per photographer per day. Recommend two photographers for events of 100 or more — reliably delivers up to 160 guests per day.</p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-ink-900/10 pt-6 text-sm text-ink-700">
                {[
                  'Studio-quality lighting + professional backdrop',
                  'Real-time AI retouching on every image',
                  'Retouched hi-res gallery within minutes of each session',
                  'All equipment',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-0.5 text-amber-500">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/contact" className="inline-flex w-full items-center justify-between rounded-full border border-ink-900/20 px-6 py-3 text-sm font-medium text-ink-900 hover:border-amber-500 hover:text-amber-600">
                  Get a quote <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* In-Office */}
            <div className="flex flex-col rounded-2xl border border-ink-900/10 bg-ink-50 p-8">
              <h2 className="font-serif text-2xl text-ink-900">In-Office Headshot Day</h2>
              <div className="mt-1 text-xs uppercase tracking-[0.15em] text-amber-500">Las Vegas · per photographer</div>
              <div className="mt-3 font-serif text-4xl text-ink-900">$3,500<span className="text-xl">/day</span></div>
              <div className="mt-2 text-sm text-ink-500">Out-of-market: quote individually</div>
              <p className="mt-4 text-sm text-ink-600">Typically 15–20 guests per hour. Ideal for onboarding classes, annual brand refreshes, and teams that need consistent headshots across a distributed roster.</p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-ink-900/10 pt-6 text-sm text-ink-700">
                {[
                  'Studio setup in your office or conference room',
                  'Real-time AI retouching on every image',
                  'Same quality output as trade show activation',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-0.5 text-amber-500">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link href="/contact" className="inline-flex w-full items-center justify-between rounded-full border border-ink-900/20 px-6 py-3 text-sm font-medium text-ink-900 hover:border-amber-500 hover:text-amber-600">
                  Request a quote <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========== ADD-ONS ========== */}
      <section className="border-y border-ink-900/10 bg-ink-100/40 py-24">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <h2 className="font-serif text-display text-ink-900">Add-ons</h2>
          <p className="mt-4 max-w-2xl text-ink-600">Available for trade show and SKO activations.</p>
          <div className="mt-12 grid gap-px border-y border-ink-900/10 bg-ink-900/10 md:grid-cols-2 lg:grid-cols-3">
            {[
              ['Second photographer', 'Approx. doubles day rate', 'Recommended for SKOs and large booths. Reliably delivers up to 160 guests per day.'],
              ['Advanced retouching', '~$19/image', 'More personalized editing — skin, background, glasses glare — beyond automatic. Pre-paid by sponsor or guest-selectable in gallery. Steven does the edit; updated photo appears in the same gallery typically the same day.'],
              ['Additional photography station', 'From $3,500', 'Add capacity for busier booths and longer shows.'],
            ].map(([t, p, d]) => (
              <div key={t} className="bg-ink-50 p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-serif text-xl text-ink-900">{t}</h3>
                  <div className="shrink-0 text-sm font-medium text-amber-600">{p}</div>
                </div>
                <p className="mt-3 text-sm text-ink-600">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== DEPOSIT ========== */}
      <section className="py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="rounded-2xl border border-ink-900/10 bg-ink-50 p-8 md:p-10">
            <h2 className="font-serif text-2xl text-ink-900">Booking &amp; payment terms</h2>
            <p className="mt-4 max-w-2xl text-ink-700">
              50% deposit upon booking. Balance due approximately two weeks before the event. Terms are flexible — ask.
            </p>
            <div className="mt-6">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-medium text-ink-50 hover:bg-amber-500">
                Request a quote <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FAQSection items={FAQS} title="Pricing — FAQ" />
      <CTABand
        headline="Tell us your show. We'll send a firm quote in 24 hours."
        primary={{ label: 'Request quote', href: '/contact' }}
        secondary={{ label: 'See services', href: '/services' }}
      />
    </>
  );
}
