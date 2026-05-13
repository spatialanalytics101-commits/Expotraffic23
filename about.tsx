import Link from 'next/link';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs, CTABand, TestimonialGrid } from '@/components/UI';
import { SITE } from '@/lib/site';

export const metadata = buildMetadata({
  title: 'About ExpoTraffic — Steven Fogarty, Las Vegas Tradeshow Photographer',
  description:
    'ExpoTraffic is Steven Joseph Fogarty\'s headshot activation company based in Las Vegas. Since 2017, we\'ve run headshot lounges for AWS, LinkedIn, IBM, Dell, CrowdStrike, and more.',
  path: '/about',
  keywords: [
    'about ExpoTraffic',
    'Steven Fogarty photographer',
    'Las Vegas tradeshow headshot photographer',
    'headshot activation company',
  ],
});

export default function AboutPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(trail),
          {
            '@context': 'https://schema.org',
            '@type': 'AboutPage',
            url: `${SITE.baseUrl}/about`,
            name: 'About ExpoTraffic',
            mainEntity: {
              '@id': `${SITE.baseUrl}/#business`,
            },
          },
        ]}
      />

      {/* ========== HERO ========== */}
      <section className="bg-ink-50 pb-20 pt-16 lg:pb-32 lg:pt-20">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <Breadcrumbs trail={trail} />
          <div className="mt-10 max-w-3xl">
            <h1 className="font-serif text-display-xl text-ink-900">
              Built on <em className="italic text-amber-500">one thing</em>.
            </h1>
            <p className="mt-8 text-xl leading-relaxed text-ink-700">
              ExpoTraffic exists to run the best headshot activation on the floor. Not the most — the best. One photographer, one standard, every show.
            </p>
          </div>
        </div>
      </section>

      {/* ========== STEVEN BIO ========== */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">The photographer</div>
              <h2 className="mt-4 font-serif text-display-lg text-ink-900">
                Steven Joseph Fogarty
              </h2>
            </div>
            <div className="max-w-prose-wide space-y-6 text-lg leading-relaxed text-ink-700">
              <p>
                Steven Joseph Fogarty is the founder and lead photographer at ExpoTraffic, based in Las Vegas, Nevada. Since 2017, he has specialized exclusively in tradeshow headshot activations — a model he has refined into the most repeatable, high-output lead-capture format in the industry.
              </p>
              <p>
                ExpoTraffic has run headshot lounges for AWS, LinkedIn, IBM, Dell&nbsp;&middot;&nbsp;EMC, CrowdStrike, CSCMP EDGE, ACFE, CompTIA, and more.
              </p>
              <p>
                When you book ExpoTraffic, Steven runs the camera. Not an associate, not a subcontractor — Steven. Every show.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-medium text-ink-50 hover:bg-amber-500"
                >
                  Work with Steven <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-ink-900/20 px-7 py-3.5 text-sm font-medium text-ink-900 hover:border-amber-500 hover:text-amber-600"
                >
                  See the work
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CLIENTS ========== */}
      <section className="border-y border-ink-900/10 bg-ink-100/40 py-24">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Headshot activation clients</div>
          <h2 className="mt-4 font-serif text-display-lg text-ink-900 max-w-2xl">
            The brands that have run a headshot lounge with ExpoTraffic.
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[
              'AWS',
              'LinkedIn',
              'IBM',
              'Dell · EMC',
              'CrowdStrike',
              'CSCMP EDGE',
              'ACFE',
              'CompTIA',
              'PPD Biotech',
              'EVIDERA',
              'TravelZoo',
              'National Western Life',
            ].map((client) => (
              <div
                key={client}
                className="rounded-xl border border-ink-900/10 bg-ink-50 px-5 py-4 text-sm font-medium text-ink-700"
              >
                {client}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== THE STANDARD ========== */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">The standard</div>
              <h2 className="mt-4 font-serif text-display-lg text-ink-900">
                What we commit to on every show.
              </h2>
            </div>
            <div className="max-w-prose-wide">
              <div className="space-y-8">
                {[
                  {
                    t: 'Steven on camera',
                    d: 'No subcontractors. No associates. The photographer you hire is the photographer who shows up. This is non-negotiable — and it\'s why the quality is consistent from show to show.',
                  },
                  {
                    t: 'Real-time AI retouching',
                    d: 'Every image is processed automatically before it leaves the booth. Clean skin, sharp background, correct exposure — delivered to the guest\'s inbox within 60 seconds of their session.',
                  },
                  {
                    t: 'Clean lead data at close of show',
                    d: 'You receive a clean .CSV of every registered guest — name, email, timestamp — at the end of each show day or at close of show, whichever you prefer. No integration work required.',
                  },
                  {
                    t: '250+ leads per day',
                    d: 'A single-station headshot lounge reliably captures approximately 250 unique opt-in contacts per 8-hour tradeshow day. More with multiple stations or extended booth hours.',
                  },
                ].map(({ t, d }) => (
                  <div key={t} className="border-t border-ink-900/10 pt-8">
                    <h3 className="font-serif text-xl text-ink-900">{t}</h3>
                    <p className="mt-3 text-ink-600">{d}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="border-t border-ink-900/10 py-24 md:py-32">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="mb-16 max-w-2xl">
            <div className="text-xs uppercase tracking-[0.3em] text-amber-500">What clients say</div>
            <h2 className="mt-4 font-serif text-display-lg text-ink-900">
              From the people who hired us.
            </h2>
          </div>
          <TestimonialGrid />
        </div>
      </section>

      <CTABand
        headline="Ready to run the best booth at your next show?"
        sub="Tell us your show and dates. We'll confirm availability within 24 hours."
        primary={{ label: 'Get in touch', href: '/contact' }}
        secondary={{ label: 'See pricing', href: '/pricing' }}
      />
    </>
  );
}
