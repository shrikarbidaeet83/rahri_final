'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ContactModal from '@/components/common/ContactModal';

const services = [
  {
    title: 'NRI Services',
    description: 'We help NRIs invest in India with properties that match global standards, lifestyle, and expectations.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    title: 'After Sales Support',
    description: 'Documentation Support, Customer Support Channels, Resale and Lease assistance.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
      </svg>
    ),
  },
  {
    title: 'Project Management',
    description: 'Documentation Support, Customer Support Channels, Resale and Lease assistance.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  {
    title: 'Legal ',
    description: 'We handle the entire legal closing process, so you can focus on your life and work with complete peace of mind.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
      </svg>
    ),
  },
  {
    title: 'Consultation',
    description: 'Our goal is to help you find a property that perfectly aligns with your needs, goals, and aspirations.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const cardVariants = {
  hidden: { y: 32, opacity: 0, scale: 0.96 },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASE },
  },
};

interface ServicesSectionProps {
  showIntro?: boolean;
}

export default function ServicesSection ({ showIntro = true }: ServicesSectionProps) {
  const [contactOpen, setContactOpen] = useState(false);
  const topRow = services.slice(0, 3);
  const bottomRow = services.slice(3);

  const cardsGrid = (
    <div className="space-y-5">
      {/* Top row: 3 cards */}
      <motion.div
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
        variants={containerVariants}
        initial={showIntro ? 'hidden' : 'visible'}
        whileInView={showIntro ? 'visible' : undefined}
        viewport={showIntro ? { once: true, amount: 0.15 } : undefined}
      >
        {topRow.map((service) => (
          <motion.div
            key={service.title}
            variants={cardVariants}
            className="bg-white rounded-xl p-6 shadow-(--card-shadow) border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-(--color-secondary-soft) flex items-center justify-center text-(--color-secondary) mb-4">
              {service.icon}
            </div>
            <h3
              className="text-lg font-bold text-gray-900"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              {service.title}
            </h3>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom row: 2 wider cards */}
      <motion.div
        className="grid sm:grid-cols-2 gap-5"
        variants={containerVariants}
        initial={showIntro ? 'hidden' : 'visible'}
        whileInView={showIntro ? 'visible' : undefined}
        viewport={showIntro ? { once: true, amount: 0.15 } : undefined}
      >
        {bottomRow.map((service) => (
          <motion.div
            key={service.title}
            variants={cardVariants}
            className="bg-white rounded-xl p-6 shadow-(--card-shadow) border border-gray-100 hover:shadow-md transition-shadow"
          >
            <div className="w-12 h-12 rounded-xl bg-(--color-secondary-soft) flex items-center justify-center text-(--color-secondary) mb-4">
              {service.icon}
            </div>
            <h3
              className="text-lg font-bold text-gray-900"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              {service.title}
            </h3>
            <p className="text-sm text-gray-500 mt-2 leading-relaxed">
              {service.description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );

  return (
    <>
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="site-container">
          {showIntro ? (
            <div className="grid lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16">
              {/* Left - intro */}
              <motion.div
                initial={{ x: -24, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <h2
                  className="type-h2 text-gray-900"
                  style={{ fontFamily: 'var(--font-playfair)' }}
                >
                  Our Other Services
                </h2>
                <p className="mt-4 text-gray-500 leading-relaxed">
                  We guide you through every step — from consultation to paperwork and investment decisions — ensuring a smooth, transparent, and stress-free experience.
                </p>
                <button
                  type="button"
                  className="pub-btn pub-btn-secondary mt-6"
                  onClick={() => setContactOpen(true)}
                >
                  Connect with our team
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </button>
              </motion.div>

              {/* Right - service cards with stagger */}
              {cardsGrid}
            </div>
          ) : cardsGrid}
        </div>
      </section>

      {showIntro && <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />}
    </>
  );
}
