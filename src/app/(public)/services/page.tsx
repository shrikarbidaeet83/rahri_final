import type { Metadata } from 'next';
import ContactSection from '@/components/public/layout/ContactSection';
import ServicesSection from '@/components/public/layout/ServicesSection';
import ServicesHeroCTA from '@/components/public/layout/ServicesHeroCTA';

export const metadata: Metadata = {
  title: 'Our Services | Rahri Services',
  description:
    'From NRI assistance to legal guidance, after-sales support to project management — we handle every step of your real estate journey.',
};

export default function ServicesPage () {
  return (
    <>
      {/* Hero */}
      <section className="bg-white pt-32 pb-16 lg:pb-20">
        <div className="site-container text-center">
          <h1
            className="type-h1 text-gray-900"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            Our Services
          </h1>
          <p className="mt-4 type-body-18 text-gray-500 max-w-2xl mx-auto leading-relaxed">
            From consultation to possession and beyond — we handle every step of
            your real estate journey so you never have to go it alone.
          </p>
          <ServicesHeroCTA />
        </div>
      </section>

      {/* Services cards (same pattern/data as home page) */}
      <ServicesSection showIntro={false} />

      {/* Contact CTA */}
      <ContactSection />
    </>
  );
}
