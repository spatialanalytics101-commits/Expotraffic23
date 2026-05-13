import Link from 'next/link';
import { buildMetadata, breadcrumbSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs } from '@/components/UI';
import { SITE } from '@/lib/site';

export const metadata = buildMetadata({
  title: 'Contact ExpoTraffic — Las Vegas Tradeshow Photography Quotes',
  description:
    'Contact ExpoTraffic for tradeshow headshot activation quotes, SKO headshot bookings, and Las Vegas event photography. Reply within one business day. Steve Fogarty, founder.',
  path: '/contact',
  keywords: [
    'contact ExpoTraffic',
    'Las Vegas tradeshow photographer contact',
    'headshot activation quote',
    'SKO photographer quote',
  ],
});

export default function ContactPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(trail),
          {
            '@context': 'https://schema.org',
            '@type': 'ContactPage',
            url: `${SITE.baseUrl}/contact`,
            name: 'Contact ExpoTraffic',
            mainEntity: {
              '@id': `${SITE.baseUrl}/#business`,
            },
          },
        ]}
      />

      <section className="bg-ink-50 pb-20 pt-16 lg:pb-32 lg:pt-20">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <Breadcrumbs trail={trail} />

          <div className="mt-12 grid gap-20 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h1 className="font-serif text-display-xl text-ink-900">
                Let&rsquo;s <em className="italic text-amber-500">talk</em>.
              </h1>
              <p className="mt-8 max-w-md text-lg leading-relaxed text-ink-700">
                Tell us about your show, your team, or your event. We&rsquo;ll reply within one business day with availability and a production plan.
              </p>

              <div className="mt-12 space-y-8">
                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Call</div>
                  <a
                    href={`tel:${SITE.phone}`}
                    className="mt-3 block font-serif text-3xl text-ink-900 hover:text-amber-600"
                  >
                    {SITE.phoneDisplay}
                  </a>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Email</div>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="mt-3 block font-serif text-2xl text-ink-900 hover:text-amber-600"
                  >
                    {SITE.email}
                  </a>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Based in</div>
                  <address className="mt-3 block not-italic text-lg text-ink-700">
                    {SITE.address.locality}, {SITE.address.region} {SITE.address.postalCode}
                    <br />
                    United States
                  </address>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Working with us</div>
                  <div className="mt-3 space-y-1 text-sm text-ink-700">
                    <div>Expo producers &amp; sponsors</div>
                    <div>Anchor booth exhibitors</div>
                    <div>Marketing &amp; comms teams</div>
                    <div>HR &amp; people ops (SKO)</div>
                    <div>Event agencies (white-label)</div>
                  </div>
                </div>

                <div>
                  <div className="text-xs uppercase tracking-[0.3em] text-amber-500">What happens next</div>
                  <p className="mt-3 text-sm text-ink-700">
                    30-minute scoping call if it&rsquo;s a fit. From there, a production plan and firm quote within 24 hours.
                  </p>
                  <p className="mt-2 text-sm text-ink-700">
                    <strong className="font-medium text-ink-900">50% deposit upon booking.</strong> Balance due approximately two weeks before the event. Terms are flexible.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:pl-8">
              <div className="rounded-2xl border border-ink-900/10 bg-ink-100/40 p-8 md:p-10">
                <h2 className="font-serif text-2xl text-ink-900">Send a request</h2>
                <p className="mt-2 text-sm text-ink-600">Every field helps us give you an accurate quote. All fields marked optional are truly optional.</p>
                <form className="mt-8 space-y-6" action="#" method="POST">
                  {/* Contact info */}
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-ink-600" htmlFor="name">Your name</label>
                      <input id="name" name="name" type="text" required className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-amber-500 focus:outline-none" placeholder="Alex Smith" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-ink-600" htmlFor="email">Work email</label>
                      <input id="email" name="email" type="email" required className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-amber-500 focus:outline-none" placeholder="alex@company.com" />
                    </div>
                  </div>

                  {/* Inquiry type */}
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-ink-600" htmlFor="inquiry-type">Type of inquiry</label>
                    <select id="inquiry-type" name="inquiry_type" className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 focus:border-amber-500 focus:outline-none">
                      <option value="">Select one</option>
                      <option value="tradeshow">Trade show headshot activation</option>
                      <option value="sko">Sales kickoff (SKO) headshots</option>
                      <option value="in-office">In-office headshot day</option>
                      <option value="producer">Show producer / agency inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  {/* Date range */}
                  <div>
                    <div className="mb-1.5 text-xs uppercase tracking-[0.15em] text-ink-600">Event date range</div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1 block text-xs text-ink-500" htmlFor="show-opens">Show opens</label>
                        <input id="show-opens" name="show_opens" type="date" className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 focus:border-amber-500 focus:outline-none" />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs text-ink-500" htmlFor="show-closes">Show closes</label>
                        <input id="show-closes" name="show_closes" type="date" className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 focus:border-amber-500 focus:outline-none" />
                      </div>
                    </div>
                  </div>

                  {/* Optional fields */}
                  <div className="space-y-4 border-t border-ink-900/10 pt-4">
                    <p className="text-xs text-ink-500">Optional — helps us give you a sharper quote</p>
                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-ink-600" htmlFor="event-name">Show / event name <span className="normal-case text-ink-400">(optional)</span></label>
                      <input id="event-name" name="event_name" type="text" className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-amber-500 focus:outline-none" placeholder="e.g. CES, AWS re:Invent, our internal SKO" />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-ink-600" htmlFor="city">City or venue <span className="normal-case text-ink-400">(optional)</span></label>
                      <input id="city" name="city" type="text" className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-amber-500 focus:outline-none" placeholder="Las Vegas · LVCC" />
                    </div>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-ink-600" htmlFor="attendance">Expected daily attendance <span className="normal-case text-ink-400">(optional)</span></label>
                        <input id="attendance" name="attendance" type="text" className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-amber-500 focus:outline-none" placeholder="e.g. 500/day" />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-ink-600" htmlFor="booth-size">Booth size <span className="normal-case text-ink-400">(optional)</span></label>
                        <input id="booth-size" name="booth_size" type="text" className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-amber-500 focus:outline-none" placeholder="e.g. 20×20" />
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="mb-1.5 block text-xs uppercase tracking-[0.15em] text-ink-600" htmlFor="message">Anything else? <span className="normal-case text-ink-400">(optional)</span></label>
                    <textarea id="message" name="message" rows={4} className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-amber-500 focus:outline-none" placeholder="Tell us about your show, what you're trying to accomplish, or any questions you have." />
                  </div>

                  <button type="submit" className="inline-flex w-full items-center justify-center rounded-full bg-ink-900 px-7 py-3.5 text-sm font-medium text-ink-50 hover:bg-amber-500">
                    Send request <span aria-hidden="true" className="ml-2">→</span>
                  </button>
                </form>
                <p className="mt-6 text-xs text-ink-500">
                  By submitting, you agree to our{' '}
                  <Link href="/legal/privacy-policy" className="underline underline-offset-4">privacy policy</Link>.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
