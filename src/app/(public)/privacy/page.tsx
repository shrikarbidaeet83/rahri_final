import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | Rahri Services',
  description: 'Privacy policy for Rahri Services.',
};

export default function PrivacyPage () {
  return (
    <section className="bg-white pt-32 pb-20">
      <div className="site-container">
        <div className="max-w-3xl mx-auto">
          <h1
            className="type-h2 text-gray-900 mb-4"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Privacy Policy
          </h1>
          <p className="text-gray-500 mb-10 text-sm">Last updated: February 2026</p>

          <div className="space-y-8 text-gray-500 leading-relaxed">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">1. Information We Collect</h2>
              <p>
                We collect information you provide directly to us, such as your name, email address,
                phone number, and message when you fill out a contact form or enquiry. We may also
                collect usage data such as pages visited and time spent on the site.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">2. How We Use Your Information</h2>
              <p>
                We use the information we collect to respond to your enquiries, provide our services,
                send relevant updates (with your consent), and improve our website and offerings. We
                do not sell your personal data to third parties.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">3. Data Storage</h2>
              <p>
                Your data is stored securely and retained only as long as necessary to fulfil the
                purposes for which it was collected. We implement appropriate technical and
                organisational measures to protect your information.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">4. Cookies</h2>
              <p>
                Our website may use cookies to enhance your browsing experience. You can choose to
                disable cookies through your browser settings, though this may affect some
                functionality of the website.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">5. Third-Party Links</h2>
              <p>
                Our website may contain links to third-party websites. We are not responsible for the
                privacy practices of those sites and encourage you to review their privacy policies.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">6. Your Rights</h2>
              <p>
                You have the right to access, correct, or request deletion of your personal data. To
                exercise these rights, please contact us at{' '}
                <a href="mailto:info@rahriservices.com" className="text-(--color-primary) hover:underline">
                  info@rahriservices.com
                </a>
                .
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">7. Changes to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of significant
                changes by posting the new policy on this page with an updated date.
              </p>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-900 mb-2">8. Contact</h2>
              <p>
                For any privacy-related questions, please{' '}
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
