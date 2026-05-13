import Link from 'next/link';
import { buildMetadata, serviceSchema, faqSchema, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs, CTABand, FAQSection, QuickContactForm } from '@/components/UI';

export const metadata = buildMetadata({
  title: 'SKO Headshots — Sales Kickoff Headshot Photography | ExpoTraffic',
  description:
    'Professional headshots for sales kickoffs and corporate events. Real-time AI retouching, instant delivery to every attendee, 80+ headshots per photographer per day. Las Vegas and nationwide.',
  path: '/services/sko-sales-kickoff-headshots',
  keywords: [
    'SKO headshots',
    'sales kickoff headshot photographer',
    'corporate event headshots',
    'SKO photography Las Vegas',
    'team headshots sales kickoff',
  ],
});

const FAQS = [
  {
    q: 'How many people can you photograph in a day?',
    a: 'Plan for approximately 80 guests per photographer per day. For events of 100 or more, we strongly recommend two photographers — which reliably delivers up to 160 guests per day and eliminates wait-time friction.',
  },
  {
    q: 'When do guests receive their photos?',
    a: 'Within minutes of each session. Every image is processed through real-time AI retouching before delivery. Guests receive a personalized email with a link to their private gallery of retouched headshots — typically while they\'re still in the room.',
  },
  {
    q: 'What\'s the difference between SKO and a tradeshow activation?',
    a: 'A tradeshow activation is designed for lead capture — attendees opt in, your sales team works the queue, and you receive a .CSV export. An SKO activation focuses on delivering excellent headshots to every team member efficiently. The photography quality and delivery system are identical; the context and workflow are different.',
  },
  {
    q: 'Do you travel for SKOs?',
    a: 'Yes. National SKO rates are $4,900/day per photographer and include flight, cargo, meals, and local transport. We work SKOs across the US — Las Vegas is home base but no show is out of reach.',
  },
  {
    q: 'Can we offer advanced retouching for our team?',
    a: 'Yes. Advanced manual retouching (~$19/image) goes deeper than automatic retouching — skin, backgrounds, glasses glare, personalized adjustments. It can be pre-paid by the sponsor or made guest-selectable in the gallery.',
  },
];

export default function SKOHeadshotsPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'SKO headshots', path: '/services/sko-sales-kickoff-headshots' },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(trail),
          serviceSchema({
            name: 'Sales Kickoff (SKO) Headshot Photography',
            description: 'Professional headshot photography for sales kickoffs and corporate events — real-time AI retouching and instant delivery to every attendee.',
            path: '/services/sko-sales-kickoff-headshots',
            priceLow: 4500,
            priceHigh: 9800,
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
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Las Vegas &amp; nationwide</div>
              <h1 className="mt-4 font-serif text-display-xl text-ink-900">
                Sales kickoff <em className="italic text-amber-500">headshots</em>.
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink-700">
                Give your entire team a LinkedIn-ready headshot in a single day. Studio-quality lighting, real-time AI retouching, and instant delivery — so no one leaves the kickoff without a photo they&rsquo;re proud to use.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-medium text-ink-50 hover:bg-amber-500"
                >
                  Get a quote <span aria-hidden="true">→</span>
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
                <div className="text-xs uppercase tracking-[0.3em] text-amber-500">SKO quote</div>
                <div className="mt-6"><QuickContactForm compact /></div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* THROUGHPUT */}
      <section className="border-y border-ink-900/10 bg-ink-100/40 py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-px bg-ink-900/10 sm:grid-cols-3">
            {[
              ['80+', 'Guests per photographer per day'],
              ['160+', 'Guests per day with two photographers'],
              ['Minutes', 'Delivery time per gallery'],
            ].map(([n, l]) => (
              <div key={l} className="bg-ink-50 px-8 py-10">
                <div className="font-serif text-4xl text-ink-900">{n}</div>
                <div className="mt-2 text-xs uppercase tracking-[0.15em] text-ink-500">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">The experience</div>
              <h2 className="mt-4 font-serif text-display-lg text-ink-900">
                Studio quality.<br />Zero friction.
              </h2>
            </div>
            <div className="space-y-8 text-lg leading-relaxed text-ink-700">
              <p>
                Each team member steps in front of a professional studio lighting setup — the same rig used for major conference headshot activations at CES and AWS re:Invent. Steven coaches every person through their best angles in a two-minute session.
              </p>
              <p>
                Real-time AI retouching processes every image automatically — skin, background, brightness — in seconds. Within minutes of their session, each team member receives a personalized email with a link to their private gallery of retouched high-resolution headshots.
              </p>
              <p>
                No batch turnaround. No &ldquo;we&rsquo;ll send them next week.&rdquo; Every guest leaves the kickoff with a photo in their inbox.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PHOTOGRAPHER RECOMMENDATION */}
      <section className="border-t border-ink-900/10 bg-ink-100/40 py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="max-w-3xl rounded-2xl border border-amber-500/40 bg-ink-50 p-8 ring-2 ring-amber-500/20 md:p-10">
            <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Capacity planning</div>
            <h2 className="mt-4 font-serif text-2xl text-ink-900">How many photographers do you need?</h2>
            <div className="mt-6 space-y-4 text-ink-700">
              <p>
                <strong className="font-medium text-ink-900">Up to ~80 guests:</strong> One photographer is sufficient for a full day.
              </p>
              <p>
                <strong className="font-medium text-ink-900">100+ guests:</strong> Two photographers are strongly recommended. Two stations running in parallel reliably deliver up to 160 headshots per day and eliminate wait-time frustration for your team.
              </p>
              <p>
                <strong className="font-medium text-ink-900">200+ guests or multi-day SKOs:</strong> We&rsquo;ll build a production plan that fits your schedule and headcount. Contact us with your numbers and we&rsquo;ll map it out.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="border-t border-ink-900/10 py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <h2 className="font-serif text-display text-ink-900">SKO day rates.</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <div className="flex flex-col rounded-2xl border border-amber-500 bg-ink-50 p-8 ring-2 ring-amber-500/30">
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Las Vegas</div>
              <div className="mt-2 font-serif text-4xl text-ink-900">$4,500<span className="text-xl">/day</span></div>
              <div className="mt-1 text-sm text-ink-500">Per photographer · All-inclusive</div>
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
                <Link href="/contact" className="inline-flex w-full items-center justify-between rounded-full bg-ink-900 px-6 py-3 text-sm font-medium text-ink-50 hover:bg-amber-500">
                  Get a quote <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="flex flex-col rounded-2xl border border-ink-900/10 bg-ink-50 p-8">
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">National / Out-of-Market</div>
              <div className="mt-2 font-serif text-4xl text-ink-900">$4,900<span className="text-xl">/day</span></div>
              <div className="mt-1 text-sm text-ink-500">Per photographer · Travel included</div>
              <p className="mt-4 text-sm text-ink-600">Includes flight, cargo, meals, and local transport. Same inclusions as Las Vegas rate.</p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-ink-900/10 pt-6 text-sm text-ink-700">
                {[
                  'All Las Vegas inclusions apply',
                  'Flight, cargo, meals, local transport included',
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
          </div>
        </div>
      </section>

      <FAQSection items={FAQS} title="SKO headshots — FAQ" />

      <CTABand
        headline="Give your team headshots they&rsquo;ll actually use."
        sub="Tell us your headcount, dates, and location. We&rsquo;ll send a production plan within 24 hours."
        primary={{ label: 'Get a quote', href: '/contact' }}
        secondary={{ label: 'See all pricing', href: '/pricing' }}
      />
    </>
  );
}
