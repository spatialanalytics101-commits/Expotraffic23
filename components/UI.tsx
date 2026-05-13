import Link from 'next/link';
import { TESTIMONIALS } from '@/lib/site';

// ── Breadcrumbs ──────────────────────────────────────────────────────────────
export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-ink-500">
      {trail.map((item, i) => (
        <span key={item.path} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden="true" className="text-ink-400">/</span>}
          {i < trail.length - 1 ? (
            <Link href={item.path} className="hover:text-ink-900">{item.name}</Link>
          ) : (
            <span aria-current="page" className="text-ink-700">{item.name}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

// ── CTABand ──────────────────────────────────────────────────────────────────
interface CTABandProps {
  headline: string;
  sub?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string };
}
export function CTABand({ headline, sub, primary, secondary }: CTABandProps) {
  const p = primary ?? { label: 'Get a quote', href: '/contact' };
  return (
    <section className="bg-ink-900 py-20 md:py-28">
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        <div className="max-w-3xl">
          <h2 className="font-serif text-display-lg text-ink-50">{headline}</h2>
          {sub && <p className="mt-4 text-lg text-ink-400">{sub}</p>}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href={p.href} className="inline-flex items-center gap-2 rounded-full bg-amber-500 px-8 py-4 font-medium text-ink-900 hover:bg-amber-600">
              {p.label} <span aria-hidden="true">→</span>
            </Link>
            {secondary && (
              <Link href={secondary.href} className="inline-flex items-center gap-2 rounded-full border border-ink-50/20 px-8 py-4 font-medium text-ink-50 hover:border-ink-50/40">
                {secondary.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── FAQSection ───────────────────────────────────────────────────────────────
export function FAQSection({ items, title }: { items: { q: string; a: string }[]; title?: string }) {
  return (
    <section className="border-t border-ink-900/10 py-24">
      <div className="mx-auto max-w-[88rem] px-6 lg:px-10">
        {title && <h2 className="mb-12 font-serif text-display text-ink-900">{title}</h2>}
        <div className="space-y-px divide-y divide-ink-900/10">
          {items.map(({ q, a }) => (
            <details key={q} className="group py-6">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-lg font-medium text-ink-900 marker:hidden">
                <span>{q}</span>
                <span aria-hidden="true" className="shrink-0 text-ink-400 transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-ink-700">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── TestimonialGrid ──────────────────────────────────────────────────────────
export function TestimonialGrid({ limit }: { limit?: number }) {
  const items = limit ? TESTIMONIALS.slice(0, limit) : TESTIMONIALS;
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {items.map((t) => (
        <blockquote key={t.id} className="rounded-2xl border border-ink-900/10 bg-ink-50 p-8">
          <p className="text-lg leading-relaxed text-ink-700">&ldquo;{t.quote}&rdquo;</p>
          <footer className="mt-6 flex items-center gap-3">
            <div className="h-8 w-8 rounded-full bg-amber-500/20" aria-hidden="true" />
            <div>
              <div className="text-sm font-medium text-ink-900">{t.author}</div>
              <div className="text-xs text-ink-500">{t.company} · {t.event}</div>
            </div>
          </footer>
        </blockquote>
      ))}
    </div>
  );
}

// ── StatsRow ─────────────────────────────────────────────────────────────────
export function StatsRow() {
  return (
    <div className="grid gap-px bg-ink-900/10 sm:grid-cols-2 lg:grid-cols-4">
      {[
        ['250+', 'Opt-in leads per day'],
        ['60s', 'Headshot delivery time'],
        ['10–45 min', 'Avg. booth dwell time'],
        ['Since 2017', 'Running activations'],
      ].map(([n, l]) => (
        <div key={l} className="bg-ink-50 px-8 py-10">
          <div className="font-serif text-4xl text-ink-900">{n}</div>
          <div className="mt-2 text-xs uppercase tracking-[0.15em] text-ink-500">{l}</div>
        </div>
      ))}
    </div>
  );
}

// ── ClientMarquee ────────────────────────────────────────────────────────────
export function ClientMarquee() {
  const clients = ['AWS', 'LinkedIn', 'IBM', 'Dell EMC', 'CrowdStrike', 'CSCMP EDGE', 'ACFE', 'CompTIA', 'PPD Biotech', 'EVIDERA', 'TravelZoo'];
  return (
    <div className="overflow-hidden border-y border-ink-900/10 py-5">
      <div className="flex gap-12 text-sm font-medium text-ink-500">
        {[...clients, ...clients].map((c, i) => (
          <span key={i} className="shrink-0">{c}</span>
        ))}
      </div>
    </div>
  );
}

// ── ServiceCard ──────────────────────────────────────────────────────────────
interface ServiceCardProps {
  title: string;
  description: string;
  href: string;
  price?: string;
}
export function ServiceCard({ title, description, href, price }: ServiceCardProps) {
  return (
    <Link href={href} className="group block rounded-2xl border border-ink-900/10 bg-ink-50 p-8 hover:border-amber-500/50 hover:bg-ink-100/40">
      {price && <div className="text-xs uppercase tracking-[0.3em] text-amber-500">{price}</div>}
      <h3 className="mt-3 font-serif text-2xl text-ink-900 group-hover:text-amber-600">{title}</h3>
      <p className="mt-3 text-ink-600">{description}</p>
      <div className="mt-6 text-sm font-medium text-ink-900 group-hover:text-amber-600">
        Learn more <span aria-hidden="true">→</span>
      </div>
    </Link>
  );
}

// ── QuickContactForm ─────────────────────────────────────────────────────────
export function QuickContactForm({ compact }: { compact?: boolean }) {
  return (
    <form
      name="contact"
      method="POST"
      action="/contact/success"
      className={compact ? 'space-y-3' : 'space-y-4'}
    >
      <input type="hidden" name="form-name" value="contact" />
      <div>
        <label htmlFor="name" className="sr-only">Your name</label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Your name"
          className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-amber-500 focus:outline-none"
        />
      </div>
      <div>
        <label htmlFor="email" className="sr-only">Work email</label>
        <input
          id="email"
          name="email"
          type="email"
          required
          placeholder="Work email"
          className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-amber-500 focus:outline-none"
        />
      </div>
      <div>
        <label htmlFor="show" className="sr-only">Show / event name</label>
        <input
          id="show"
          name="show"
          type="text"
          placeholder="Show / event name"
          className="w-full rounded-xl border border-ink-900/15 bg-ink-50 px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-amber-500 focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-amber-500 py-3.5 text-sm font-medium text-ink-900 hover:bg-amber-600"
      >
        Request availability →
      </button>
    </form>
  );
}
