import Link from 'next/link';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Message Sent — ExpoTraffic',
  description: 'Thanks for reaching out. We\'ll be in touch within one business day.',
  path: '/contact/success',
});

export default function ContactSuccessPage() {
  return (
    <section className="flex min-h-[70vh] items-center bg-ink-50">
      <div className="mx-auto max-w-[88rem] px-6 py-24 lg:px-10">
        <div className="max-w-xl">
          <div className="font-serif text-6xl text-amber-500">✓</div>
          <h1 className="mt-6 font-serif text-display-lg text-ink-900">Message sent.</h1>
          <p className="mt-4 text-xl text-ink-700">Thanks for reaching out. We'll reply within one business day.</p>
          <div className="mt-10"><Link href="/" className="inline-flex items-center gap-2 rounded-full bg-ink-900 px-7 py-3.5 text-sm font-medium text-ink-50 hover:bg-amber-500">Back to home →</Link></div>
        </div>
      </div>
    </section>
  );
}
