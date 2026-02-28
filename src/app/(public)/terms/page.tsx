import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms & Conditions | Rahri Services',
  description: 'Terms and conditions for using Rahri Services.',
};

export default function TermsPage () {
  return (
    <section className="bg-white pt-32 pb-20">
      <div className="site-container">
        <div className="max-w-3xl mx-auto">
          <h1
            className="type-h2 text-gray-900 mb-4"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Terms &amp; Conditions
          </h1>
          <p className="text-gray-500 mb-10 text-sm">Last updated: February 2026</p>

          <div className="space-y-8 text-gray-500 leading-relaxed">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">1. Acceptance of Terms</h2>
              <p>
                By accessing or using the Rahri Services website and services, you agree to be bound
                by these Terms &amp; Conditions. If you do not agree, please do not use our services.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">2. Services</h2>
              <p>
                Rahri Services provides real estate consultation, project assistance, NRI services,
                legal support, after-sales services, and project management. All information provided
                is for general informational purposes only and does not constitute legal or financial advice.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">3. User Responsibilities</h2>
              <p>
                You agree to provide accurate information when contacting us or filling out forms. You
                are responsible for maintaining the confidentiality of any account credentials and for
                all activities that occur under your account.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">4. Intellectual Property</h2>
              <p>
                All content on this website, including text, images, logos, and graphics, is the
                property of Rahri Services and is protected by applicable intellectual property laws.
                You may not reproduce or distribute any content without prior written permission.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">5. Limitation of Liability</h2>
              <p>
                Rahri Services shall not be liable for any indirect, incidental, or consequential
                damages arising from your use of our website or services. We do not guarantee the
                accuracy or completeness of any information provided.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">6. Changes to Terms</h2>
              <p>
                We reserve the right to update these terms at any time. Continued use of the website
                after changes constitutes your acceptance of the revised terms.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">7. Contact</h2>
              <p>
                For any questions about these terms, please{' '}
                <Link href="/contact" className="text-(--color-primary) hover:underline">
                  contact us
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
