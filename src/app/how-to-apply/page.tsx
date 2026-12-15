import Link from 'next/link';
import { createMetadata } from '@/lib/metadata';
import { JsonLd } from '@/components/seo/JsonLd';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { PROGRAM_NAME, SITE_URL, SUPPORT_EMAIL } from '@/lib/site';

const QUESTION = 'How do I apply to the DHHS Grant Program?';
const ANSWER = `Open the official apply page at ${SITE_URL}/apply. Say what the grant is for, who it helps, and how the money would be used. Submit the form on www.hhsgrantprogram.com. A reply comes by email. If you need to check a message, write ${SUPPORT_EMAIL}.`;

export const metadata = createMetadata({
  title: 'How do I apply to the DHHS Grant Program',
  description:
    'How to apply to the DHHS Grant Program: use www.hhsgrantprogram.com/apply, say what the grant is for, and submit on this site. Official support is support@hhsgrantprogram.com.',
  path: '/how-to-apply',
});

const steps = [
  {
    title: 'Open the official apply page',
    body: 'The application lives only at www.hhsgrantprogram.com/apply. That is the page that opens a file.',
  },
  {
    title: 'Say what the grant is for',
    body: 'Write the purpose in plain words: medical care, a home, a business, school, teaching, or support for a senior. Include who it helps and how the money would be used.',
  },
  {
    title: 'Submit the form on this website',
    body: 'Use your own name, email, and phone. A complete form is what the review reads.',
  },
  {
    title: 'Watch the official email',
    body: `After you submit, the file is read and a reply comes by email. Check inbox and spam. If a message looks unfamiliar, write ${SUPPORT_EMAIL} or use the Verify page.`,
  },
];

export default function HowToApplyPage() {
  return (
    <div className="bg-white">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Home', path: '/' },
          { name: 'How do I apply', path: '/how-to-apply' },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: QUESTION,
              acceptedAnswer: { '@type': 'Answer', text: ANSWER },
            },
          ],
        }}
      />
      <section className="border-b border-[var(--gp-line)] bg-[var(--gp-navy)] pt-16 pb-14 text-white">
        <div className="container-page max-w-3xl">
          <p className="section-label">Apply</p>
          <h1 className="mt-3 text-4xl text-white">How do I apply to the DHHS Grant Program?</h1>
          <p className="mt-4 leading-relaxed text-white/75">
            How to apply to {PROGRAM_NAME}: use the form on this website. The official page is{' '}
            <a href={`${SITE_URL}/apply`} className="font-semibold text-white underline">
              www.hhsgrantprogram.com/apply
            </a>
            .
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="container-page max-w-3xl">
          <ol>
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-[var(--gp-line)] py-8">
                <p className="text-xs font-semibold tracking-wider text-[var(--gp-blue)] uppercase">
                  Step {index + 1}
                </p>
                <h2 className="mt-2 text-xl text-[var(--gp-navy)]">{step.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--gp-muted)]">{step.body}</p>
              </li>
            ))}
          </ol>
          <Link href="/apply" className="btn-primary mt-4">
            Apply to the DHHS Grant Program
          </Link>
        </div>
      </section>
    </div>
  );
}
