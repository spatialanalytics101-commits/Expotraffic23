import Link from 'next/link';
import { buildMetadata, serviceSchema, faqSchema, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs, CTABand, FAQSection, TestimonialGrid, QuickContactForm } from '@/components/UI';

export const metadata = buildMetadata({
  title: 'Tradeshow Headshot Activation — 250+ Leads Per Day | ExpoTraffic',
  description:
    'Professional tradeshow headshot activation in Las Vegas and nationwide. Steven Fogarty runs a branded photo studio inside your booth — 250+ opt-in leads per day, instant delivery, clean CSV export. Since 2017.',
  path: '/services/tradeshow-headshot-activation',
  keywords: [
    'tradeshow headshot activation',
    'headshot booth tradeshow',
    'headshot lounge Las Vegas',
    'tradeshow booth lead capture',
    'conference headshot activation',
  ],
});

const FAQS = [
  {
    q: 'What\'s the minimum booth size for a headshot activation?',
    a: 'A 10×10 footprint is the minimum. We need space for the backdrop, lighting, photographer, and a short queue. Larger booths — 20×20 and up — allow for a longer queue path, which increases dwell time and leads.',
  },
  {
    q: 'How many leads can we expect?',
    a: 'A single-station lounge reliably captures 250 opt-in leads per 8-hour day, or roughly 700 across a standard 2.5-day show. With a well-engineered queue path, anchor-sponsor setups have produced 4× year-over-year lead volume.',
  },
  {
    q: 'What does the lead export include?',
    a: 'A clean .CSV of every registered guest: name, email, and timestamp. Delivered at close of show or at the end of each day if preferred. No API work, no integration dependencies.',
  },
  {
    q: 'Is AI retouching included?',
    a: 'Yes. Real-time AI retouching is included in the day rate — every image is automatically processed before it reaches the guest\'s inbox. Advanced manual retouching (~$19/image) is available as an add-on.',
  },
  {
    q: 'Do you work shows outside Las Vegas?',
    a: 'Yes — we deploy nationwide. Out-of-market rates ($6,000/day) include flight, cargo, meals, and local transport. We\'ve worked San Diego, Austin, Orlando, Chicago, Atlanta, Nashville, New Orleans, Washington D.C., and more.',
  },
];

export default function TradeshowHeadshotActivationPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Tradeshow headshot activation', path: '/services/tradeshow-headshot-activation' },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(trail),
          serviceSchema({
            name: 'Tradeshow Headshot Activation',
            description: 'Branded photo studio deployed inside your tradeshow booth — 250+ opt-in leads per day, instant retouched delivery, clean CSV export.',
            path: '/services/tradeshow-headshot-activation',
            priceLow: 5000,
            priceHigh: 18000,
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
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Las Vegas &amp; nationwide · Since 2017</div>
              <h1 className="mt-4 font-serif text-display-xl text-ink-900">
                Tradeshow headshot <em className="italic text-amber-500">activation</em>.
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink-700">
                A professionally lit photo studio inside your booth. 250+ opt-in named contacts per day. Every guest gets their retouched headshot within 60 seconds — and your sales team gets a 10 to 45-minute conversation while they wait.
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
                <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Request a quote</div>
                <div className="mt-6"><QuickContactForm compact /></div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section className="border-y border-ink-900/10 bg-ink-100/40 py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-px bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['250+', 'Opt-in leads per day'],
              ['700+', 'Leads over a 2.5-day show'],
              ['60s', 'Delivery time per headshot'],
              ['10–45 min', 'Avg. booth dwell time'],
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
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Production process</div>
            <h2 className="mt-4 font-serif text-display-lg text-ink-900">
              How it works.
            </h2>
          </div>

          <div className="mt-16 space-y-0 divide-y divide-ink-900/10">
            {[
              {
                n: '01',
                t: 'Six weeks out',
                d: 'Kickoff call. We confirm booth dimensions, electrical access, and WiFi. You send us your brand guidelines if you\'d like the registration experience customized with your logo.',
              },
              {
                n: '02',
                t: 'Show day',
                d: 'Doors open and so does the line. A QR code at the back of the queue lets guests register in under 30 seconds. Steven runs the camera — no interns, no subcontractors.',
              },
              {
                n: '03',
                t: 'Instant delivery',
                d: 'Within 60 seconds of their last shot, a personalized email arrives with a link to the guest\'s private gallery — six or more retouched headshots, branded with your logo.',
              },
              {
                n: '04',
                t: 'End of show',
                d: 'You receive a clean .CSV of every registered guest — name, email, and timestamp. Delivery at close of show, or at end of each day if you prefer.',
              },
            ].map(({ n, t, d }) => (
              <div key={n} className="grid gap-8 py-10 lg:grid-cols-[120px_1fr]">
                <div className="font-serif text-5xl text-ink-200">{n}</div>
                <div>
                  <h3 className="font-serif text-2xl text-ink-900">{t}</h3>
                  <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink-700">{d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ATTENDEE EXPERIENCE */}
      <section className="border-t border-ink-900/10 bg-ink-100/40 py-24">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Attendee experience</div>
              <h2 className="mt-4 font-serif text-display-lg text-ink-900">
                What happens when someone joins the line.
              </h2>
            </div>
            <div className="space-y-6">
              {[
                ['Joins the queue', 'They see the line and ask what\'s happening. Curiosity does the first job for you.'],
                ['Registers at the iPad', 'A branded check-in form captures their name and email in under 30 seconds. This is the lead — dressed as a standard photo release.'],
                ['Waits in line', 'Your sales team is already in the queue, having real conversations. The average wait is 10 to 15 minutes — that\'s 10 to 15 minutes of unrushed face time per prospect.'],
                ['Steps in front of the camera', 'Steven coaches each guest through their best angles in a two-minute shoot under studio-quality lighting.'],
                ['Receives their headshots', 'Within 60 seconds of the last frame, a personalized email arrives with a link to their private gallery — retouched, branded with your logo, ready to upload to LinkedIn.'],
              ].map(([title, desc], i) => (
                <div key={title} className="flex gap-6">
                  <div className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-ink-900">
                    {i + 1}
                  </div>
                  <div>
                    <div className="font-medium text-ink-900">{title}</div>
                    <p className="mt-1 text-ink-600">{desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI RETOUCHING */}
      <section className="border-t border-ink-900/10 py-24">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Real-time AI retouching</div>
              <h2 className="mt-4 font-serif text-display-lg text-ink-900">
                Every headshot is retouched before it leaves the <em className="italic">booth</em>.
              </h2>
            </div>
            <div className="max-w-prose-wide">
              <div className="rounded-2xl border-l-4 border-amber-500 bg-ink-100/50 px-8 py-6">
                <p className="text-lg leading-relaxed text-ink-700">
                  Real-time AI retouching processes every image automatically — smoothing skin, removing glasses glare, cleaning the background, correcting brightness — in the time it takes the guest to walk back to your sales team. Not batch-edited the night before. Not &ldquo;we&rsquo;ll send finals in two weeks.&rdquo; Their photo is in their inbox before they reach the next exhibitor.
                </p>
                <p className="mt-4 font-medium text-ink-900">Every image. Every guest. Included.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="border-t border-ink-900/10 py-24">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <h2 className="font-serif text-display text-ink-900">What clients say.</h2>
          <div className="mt-12">
            <TestimonialGrid />
          </div>
        </div>
      </section>

      {/* PRICING SNAPSHOT */}
      <section className="border-t border-ink-900/10 bg-ink-100/40 py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-amber-500 bg-ink-50 p-8 ring-2 ring-amber-500/30">
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Las Vegas</div>
              <div className="mt-2 font-serif text-4xl text-ink-900">$5,000<span className="text-xl">/day</span></div>
              <div className="mt-1 text-sm text-ink-500">Standard 3-day convention: $15,000 · All-inclusive</div>
              <p className="mt-4 text-sm text-ink-700">Steven Fogarty as lead photographer, studio lighting, branded gallery platform, AI retouching, Styling Ambassador, .CSV lead export. Everything.</p>
            </div>
            <div className="rounded-2xl border border-ink-900/10 bg-ink-50 p-8">
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">National / Out-of-Market</div>
              <div className="mt-2 font-serif text-4xl text-ink-900">$6,000<span className="text-xl">/day</span></div>
              <div className="mt-1 text-sm text-ink-500">Standard 3-day convention: $18,000</div>
              <p className="mt-4 text-sm text-ink-700">Includes flight, cargo, meals, and local transport. Hotel accommodation assumed comped by show producer — if Steven is responsible, quoted individually.</p>
            </div>
          </div>
          <div className="mt-8">
            <Link href="/pricing" className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 hover:text-amber-600">
              Full pricing &amp; add-ons <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <FAQSection items={FAQS} title="Tradeshow activation — FAQ" />

      <CTABand
        headline="Ready to be the booth with the line around the corner?"
        sub="Tell us your show and dates. We&rsquo;ll confirm availability within 24 hours."
        primary={{ label: 'Get a quote', href: '/contact' }}
        secondary={{ label: 'See pricing', href: '/pricing' }}
      />
    </>
  );
}
