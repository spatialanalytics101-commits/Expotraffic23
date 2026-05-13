import Link from 'next/link';
import { buildMetadata, breadcrumbSchema, faqSchema } from '@/lib/seo';
import { JsonLd } from '@/components/JsonLd';
import { Breadcrumbs, CTABand, FAQSection } from '@/components/UI';

export const metadata = buildMetadata({
  title: 'FAQ — Tradeshow Headshot Activation & Event Photography',
  description:
    'Answers to the most common questions about tradeshow headshot activations, lead capture, pricing, booking, and what to expect from ExpoTraffic. Based in Las Vegas since 2017.',
  path: '/faq',
  keywords: [
    'tradeshow headshot activation FAQ',
    'headshot booth questions',
    'ExpoTraffic FAQ',
    'tradeshow photography questions',
  ],
});

const FAQS = [
  {
    q: 'What is a tradeshow headshot activation?',
    a: 'A headshot activation is a professionally lit, on-site photo studio set up inside your tradeshow booth. Steven shoots, retouches, and delivers headshots to each attendee within 60 seconds. Each guest registers with their name and email — generating 250+ opt-in named contacts per day while your sales team holds 10 to 45-minute conversations with prospects who wait in line.',
  },
  {
    q: 'How many leads can we expect per day?',
    a: 'A single-station headshot lounge reliably captures about 250 unique leads every 8-hour tradeshow day, or roughly 700 leads across a 2.5-day show. With multiple stations or anchor-sponsor booths, we\'ve produced 4× year-over-year lead volume for clients like AWS.',
  },
  {
    q: 'How long do attendees typically spend at the booth?',
    a: 'Between 10 and 45 minutes from the moment they join the queue to when they receive their photo. That\'s 10 to 45 minutes of face time with your sales team for every lead you capture — more dwell time than any other booth activation in the industry.',
  },
  {
    q: 'What does the attendee experience look like?',
    a: 'An attendee joins the queue, registers their name and email on a branded iPad, is coached by Steven through a 2-minute shoot under professional studio lighting, and receives a personalized email with a link to their private gallery — six or more retouched headshots, branded with your company logo — within 60 seconds of their last frame. They walk away with something genuinely useful. That\'s why the line forms.',
  },
  {
    q: 'What does the lead export look like?',
    a: 'At the close of the show — or at the end of each show day if preferred — you receive a clean .CSV of every registered guest: name, email, and timestamp. No API work, no integration dependencies. Just a clean file ready to load into your team\'s workflow.',
  },
  {
    q: 'Who owns the headshots?',
    a: 'Your guests own their own photos. ExpoTraffic retains the right to use the images for portfolio and promotional purposes. Sponsors receive a full set of unbranded high-resolution files for internal use.',
  },
  {
    q: 'What backdrop options are available?',
    a: 'Our standard backdrop is a clean, neutral gray that renders beautifully for professional headshots. Custom backdrop colors or printed backgrounds can be arranged on request — ask when you inquire.',
  },
  {
    q: 'How far in advance should we book?',
    a: 'For CES, NAB, and other peak Las Vegas shows: four to six months in advance. For out-of-market shows and smaller conferences, two to three months is generally sufficient. If your show is sooner than that, reach out anyway — we sometimes have availability.',
  },
  {
    q: 'Do you travel outside Las Vegas?',
    a: 'Yes. We deploy anywhere in the continental US — San Diego, Anaheim, Austin, New Orleans, Orlando, Nashville, Atlanta, Washington D.C., Chicago, New York, and anywhere the show takes us. Out-of-market rates include flight, cargo, meals, and local transport.',
  },
  {
    q: 'What does it cost?',
    a: 'Trade show activations start at $5,000/day in Las Vegas (standard 3-day convention: $15,000, all-inclusive). Out-of-market is $6,000/day. SKO rates start at $4,500/day per photographer. In-office headshot days start at $3,500/day in Las Vegas. See the pricing page for full detail.',
  },
  {
    q: 'What are the deposit and payment terms?',
    a: '50% deposit upon booking. Balance due approximately two weeks before the event. Terms are flexible — ask.',
  },
  {
    q: 'What\'s included in the day rate?',
    a: 'Everything. Steven Fogarty as lead photographer, studio-quality lighting rig, professional backdrop, HeadshotTools registration and gallery platform branded with your logo, real-time AI retouching on every image, clean .CSV lead export at close of show, Styling Ambassador, and all equipment. No surprise line items.',
  },
];

export default function FAQPage() {
  const trail = [
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ];

  return (
    <>
      <JsonLd data={[breadcrumbSchema(trail), faqSchema(FAQS)]} />

      <section className="bg-ink-50 pb-20 pt-16 lg:pb-24 lg:pt-20">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <Breadcrumbs trail={trail} />
          <div className="mt-10 max-w-3xl">
            <h1 className="font-serif text-display-xl text-ink-900">
              Frequently asked <em className="italic text-amber-500">questions</em>.
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-ink-700">
              Everything you need to know about running a headshot activation at your next show. ExpoTraffic has been doing this since 2017 — these are the questions we hear every time.
            </p>
          </div>
        </div>
      </section>

      <FAQSection items={FAQS} title="Headshot activation FAQ" />

      <section className="border-t border-ink-900/10 py-16">
        <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-ink-900/10 bg-ink-50 p-8">
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Pricing</div>
              <h2 className="mt-3 font-serif text-xl text-ink-900">Day rates &amp; add-ons</h2>
              <p className="mt-3 text-sm text-ink-700">Transparent day rates with no packages or tiers. All-inclusive for Las Vegas shows.</p>
              <div className="mt-6">
                <Link href="/pricing" className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 hover:text-amber-600">
                  See pricing <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="rounded-2xl border border-ink-900/10 bg-ink-50 p-8">
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">How it works</div>
              <h2 className="mt-3 font-serif text-xl text-ink-900">The full production process</h2>
              <p className="mt-3 text-sm text-ink-700">From the kickoff call six weeks out to the lead export at close of show.</p>
              <div className="mt-6">
                <Link href="/services/tradeshow-headshot-activation" className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 hover:text-amber-600">
                  See how it works <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
            <div className="rounded-2xl border border-ink-900/10 bg-ink-50 p-8">
              <div className="text-xs uppercase tracking-[0.3em] text-amber-500">Get a quote</div>
              <h2 className="mt-3 font-serif text-xl text-ink-900">Tell us about your show</h2>
              <p className="mt-3 text-sm text-ink-700">We&rsquo;ll reply within one business day with availability and a production plan.</p>
              <div className="mt-6">
                <Link href="/contact" className="inline-flex items-center gap-2 text-sm font-medium text-ink-900 hover:text-amber-600">
                  Contact us <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        headline="Still have questions? Just ask."
        sub="Tell us your show and what you&rsquo;re trying to accomplish. We&rsquo;ll reply within one business day."
        primary={{ label: 'Contact us', href: '/contact' }}
        secondary={{ label: 'See pricing', href: '/pricing' }}
      />
    </>
  );
}
