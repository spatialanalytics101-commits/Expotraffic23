import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.baseUrl),
  title: { default: 'ExpoTraffic — Tradeshow Headshot Activation Las Vegas', template: '%s | ExpoTraffic' },
  description: 'Professional tradeshow headshot activations generating 250+ leads per day. Las Vegas-based, nationwide deployment. Trusted by AWS, LinkedIn, IBM, Dell, CrowdStrike.',
};

const NAV = [
  { label: 'Services', href: '/services' },
  { label: 'Events', href: '/events' },
  { label: 'Las Vegas', href: '/las-vegas' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'For Producers', href: '/for-producers' },
  { label: 'Blog', href: '/blog' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-amber-500 focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ink-900">Skip to content</a>
        <header className="sticky top-0 z-40 border-b border-ink-900/10 bg-ink-50/90 backdrop-blur-sm">
          <div className="mx-auto flex max-w-[88rem] items-center justify-between px-6 py-4 lg:px-10">
            <Link href="/" className="font-serif text-xl font-medium text-ink-900 hover:text-amber-600">
              ExpoTraffic
            </Link>
            <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
              {NAV.map((item) => (
                <Link key={item.href} href={item.href} className="text-sm text-ink-700 hover:text-ink-900">
                  {item.label}
                </Link>
              ))}
            </nav>
            <Link href="/contact" className="hidden rounded-full bg-ink-900 px-5 py-2.5 text-sm font-medium text-ink-50 hover:bg-amber-500 lg:inline-flex">
              Get a quote
            </Link>
          </div>
        </header>
        <main id="main-content">{children}</main>
        <footer className="border-t border-ink-900/10 bg-ink-900 py-16">
          <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
            <div className="grid gap-12 md:grid-cols-4">
              <div className="md:col-span-2">
                <div className="font-serif text-xl text-ink-50">ExpoTraffic</div>
                <p className="mt-4 max-w-sm text-sm text-ink-400">Tradeshow headshot activations that generate 250+ qualified leads per day. Las Vegas-based since 2017.</p>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-ink-500">Services</div>
                <ul className="mt-4 space-y-2 text-sm text-ink-400">
                  {[
                    ['Tradeshow Activation', '/services/tradeshow-headshot-activation'],
                    ['SKO Headshots', '/services/sko-sales-kickoff-headshots'],
                    ['Corporate Headshots', '/services/corporate-headshots'],
                    ['For Producers', '/for-producers'],
                    ['Pricing', '/pricing'],
                  ].map(([l, h]) => (
                    <li key={h}><Link href={h} className="hover:text-ink-50">{l}</Link></li>
                  ))}
                </ul>
              </div>
              <div>
                <div className="text-xs uppercase tracking-[0.3em] text-ink-500">Company</div>
                <ul className="mt-4 space-y-2 text-sm text-ink-400">
                  {[
                    ['About', '/about'],
                    ['FAQ', '/faq'],
                    ['Blog', '/blog'],
                    ['Portfolio', '/portfolio'],
                    ['Contact', '/contact'],
                  ].map(([l, h]) => (
                    <li key={h}><Link href={h} className="hover:text-ink-50">{l}</Link></li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-16 border-t border-ink-50/10 pt-8 text-xs text-ink-500">
              © {new Date().getFullYear()} ExpoTraffic · Steven Joseph Fogarty · Las Vegas, NV
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
