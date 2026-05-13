import Link from 'next/link';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs, CTABand, QuickContactForm } from '@/components/UI';

export const metadata = buildMetadata({
  title: 'For Show Producers & Event Agencies — ExpoTraffic',
  description:
    'ExpoTraffic partners with show producers and event agencies to build headshot lounges that become the most-trafficked activation on the floor. White-label, anchor-sponsor, and multi-show programs available.',
  path: '/for-producers',
  keywords: [
    'tradeshow headshot lounge producer',
    'conference headshot activation for producers',
    'white label headshot photography',
    'event agency headshot partner',
    'anchor sponsor headshot lounge',
  ],
});

export default function ForProducersPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'For producers', path: '/for-producers' },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(trail),
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            url: 'https://expotraffic.com/for-producers',
            name: 'For Show Producers & Event Agencies',
          },
        ]}
      />

      {/* HERO */}
      <section className="bg-ink-50 pb-20 pt-16 lg:pb-32 lg:pt-20">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <Breadcrumbs trail={trail} />
          <div className="mt-10 grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">For producers &amp; agencies</div>
              <h1 className="mt-4 font-serif text-display-xl text-ink-900">
                The headshot lounge your <em className="italic text-amber-500">sponsors</em> will fight over.
              </h1>
              <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink-700">
                A professionally run headshot lounge is the highest-demand sponsorship asset at any conference. Attendees line up. Sponsors get residual brand impressions on every LinkedIn profile updated for the next three years. Producers get an activation that elevates the entire show floor.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-medium text-ink-50 hover:bg-amber-500"
                >
                  Talk to us about your show <span aria-hidden="true">→</span>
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
                <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Producer inquiry</div>
                <div className="mt-6"><QuickContactForm compact /></div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* WHY IT WORKS FOR PRODUCERS */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Why it works</div>
              <h2 className="mt-4 font-serif text-display-lg text-ink-900">
                The most-trafficked activation on the floor.
              </h2>
            </div>
            <div className="space-y-6 text-lg leading-relaxed text-ink-700">
              <p>
                A headshot lounge creates the longest, most engaged lines at any show. The queue is self-reinforcing — a line of 40 people tells every passing attendee that whatever&rsquo;s happening here is worth stopping for. That pull increases show floor traffic density and dwell time across your entire event.
              </p>
              <p>
                Sponsors love the model because the value doesn&rsquo;t end at the show. Every attendee who uploads their headshot to LinkedIn is displaying your sponsor&rsquo;s co-branding to their professional network for an average of three years. It&rsquo;s a sponsorship asset with residual reach that no banner or lanyard can match.
              </p>
              <p>
                For producers, the headshot lounge is a straightforward premium sponsorship sell — one that sponsors rebook, and attendees specifically mention in post-show surveys.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROGRAM OPTIONS */}
      <section className="border-t border-ink-900/10 bg-ink-100/40 py-24">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <h2 className="font-serif text-display text-ink-900">How we work with producers.</h2>
          <p className="mt-4 max-w-2xl text-ink-600">Three common program structures. We&rsquo;ll build the right one for your show.</p>
          <div className="mt-12 grid gap-px border-y border-ink-900/10 bg-ink-900/10 md:grid-cols-3">
            {[
              {
                title: 'Anchor-sponsor lounge',
                desc: 'One sponsor brands the entire experience — registration, backdrop, gallery delivery, and email. Attendees receive their headshots co-branded with the sponsor\'s logo. Typically the highest-revenue sponsorship on the floor. We run the full production; you deliver the sponsor.',
              },
              {
                title: 'Producer-owned perk',
                desc: 'The conference producer runs the headshot lounge as a universal attendee benefit — included in VIP or all-access passes. No sponsor required. Drives attendee satisfaction scores and creates a distinctive show identity. Increasingly common at association conferences.',
              },
              {
                title: 'White-label / multi-show',
                desc: 'Agencies and producers who run multiple events can build the headshot lounge into their standard show package. We offer preferred pricing and priority scheduling for multi-show relationships. If you book three or more events per year, ask about our partner program.',
              },
            ].map(({ title, desc }) => (
              <div key={title} className="bg-ink-50 p-8">
                <h3 className="font-serif text-xl text-ink-900">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT WE HANDLE */}
      <section className="border-t border-ink-900/10 py-24">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Production</div>
              <h2 className="mt-4 font-serif text-display-lg text-ink-900">
                We handle everything on-site.
              </h2>
            </div>
            <div>
              <p className="text-lg leading-relaxed text-ink-700">
                From the kickoff call to the lead export at close of show, ExpoTraffic manages the entire headshot activation. You don&rsquo;t need to manage the photographer, equipment, platform, or retouching workflow.
              </p>
              <ul className="mt-8 space-y-3 text-ink-700">
                {[
                  'Pre-show: brand guidelines intake, registration platform configuration, booth logistics coordination',
                  'Show floor: Steven Fogarty as lead photographer, studio lighting rig, Styling Ambassador, HeadshotTools platform',
                  'Real-time AI retouching on every image — delivery within 60 seconds of each session',
                  'Clean .CSV lead export at close of show, or end of each day',
                  'Post-show: full image archive, final lead file, show debrief if requested',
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

      {/* RESIDUAL VALUE CALLOUT */}
      <section className="border-t border-ink-900/10 bg-ink-100/40 py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="rounded-2xl border-l-4 border-amber-500 bg-ink-50 px-8 py-10 md:px-12">
            <div className="text-xs uppercase tracking-[0.3em] text-amber-500">The LinkedIn effect</div>
            <h2 className="mt-4 font-serif text-2xl text-ink-900">Three years of impressions per headshot.</h2>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-700">
              A professional headshot stays on a LinkedIn profile for an average of three years. Every time an attendee updates their profile, comments on a post, or appears in a feed, the co-branded delivery email and gallery keep your sponsor&rsquo;s name in circulation. A single three-day activation can generate millions of impressions over the years that follow. No other sponsorship asset at a conference does that.
            </p>
          </div>
        </div>
      </section>

      {/* BOOKING TERMS */}
      <section className="border-t border-ink-900/10 py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-ink-900/10 bg-ink-50 p-8">
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Booking terms</div>
              <h2 className="mt-3 font-serif text-xl text-ink-900">Simple and flexible.</h2>
              <p className="mt-4 text-ink-700">50% deposit upon booking. Balance due approximately two weeks before the event. Terms are flexible for multi-show programs — ask.</p>
            </div>
            <div className="rounded-2xl border border-ink-900/10 bg-ink-50 p-8">
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Lead time</div>
              <h2 className="mt-3 font-serif text-xl text-ink-900">When to reach out.</h2>
              <p className="mt-4 text-ink-700">For CES, NAB, and peak Las Vegas shows: four to six months in advance. For other shows: two to three months is typically sufficient. Multi-show partner programs can be set up on a rolling annual basis.</p>
            </div>
          </div>
          <div className="mt-8">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-medium text-ink-50 hover:bg-amber-500"
            >
              Talk to us about your show <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        headline="Let&rsquo;s build the headshot lounge your attendees talk about for years."
        sub="Tell us your show, dates, and what kind of program you have in mind. We&rsquo;ll respond within one business day."
        primary={{ label: 'Contact us', href: '/contact' }}
        secondary={{ label: 'See how it works', href: '/services/tradeshow-headshot-activation' }}
      />
    </>
  );
}
