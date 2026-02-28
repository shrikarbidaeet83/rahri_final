'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ContactModal from '@/components/common/ContactModal';

const serviceDetails = [
  {
    id: 'nri',
    title: 'NRI Services',
    description:
      'We help NRIs invest in India with properties that match global standards, lifestyle, and expectations. Our dedicated NRI desk handles everything from property shortlisting to documentation, loan facilitation, and possession — so you can invest from anywhere in the world with complete confidence.',
    highlights: [
      'Remote property tours & virtual walkthroughs',
      'Power of Attorney assistance',
      'FEMA & RBI compliance guidance',
      'Repatriation of funds support',
      'Dedicated relationship manager',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 002.625.372 9.337 9.337 0 004.121-.952 4.125 4.125 0 00-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 018.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0111.964-3.07M12 6.375a3.375 3.375 0 11-6.75 0 3.375 3.375 0 016.75 0zm8.25 2.25a2.625 2.625 0 11-5.25 0 2.625 2.625 0 015.25 0z" />
      </svg>
    ),
  },
  {
    id: 'after-sales',
    title: 'After Sales',
    description:
      'Our commitment does not end at possession. We provide end-to-end after-sales support to ensure your post-purchase experience is as smooth as the buying process.',
    highlights: [
      'Documentation & registration support',
      'Resale & lease assistance',
      'Customer grievance resolution',
      'Society formation guidance',
      'Ongoing support channels',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364V3h-3v18m3-13.636l10.5-3.819" />
      </svg>
    ),
  },
  {
    id: 'project-management',
    title: 'Project Management',
    description:
      'We oversee real estate projects from conception to completion — coordinating between developers, contractors, and buyers to ensure timely delivery, quality construction, and transparent reporting.',
    highlights: [
      'Timeline tracking & milestone reporting',
      'Quality inspection visits',
      'Contractor & vendor coordination',
      'Budget oversight & cost control',
      'Buyer communication management',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
      </svg>
    ),
  },
  {
    id: 'legal',
    title: 'Legal Services',
    description:
      'We handle the entire legal closing process so you can focus on your life and work with complete peace of mind. From title verification to registration, our legal team ensures every transaction is watertight.',
    highlights: [
      'Title search & due diligence',
      'Sale agreement & deed drafting',
      'RERA compliance checks',
      'Stamp duty & registration',
      'Property dispute resolution',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v17.25m0 0c-1.472 0-2.882.265-4.185.75M12 20.25c1.472 0 2.882.265 4.185.75M18.75 4.97A48.416 48.416 0 0012 4.5c-2.291 0-4.545.16-6.75.47m13.5 0c1.01.143 2.01.317 3 .52m-3-.52l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.988 5.988 0 01-2.031.352 5.988 5.988 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L18.75 4.971zm-16.5.52c.99-.203 1.99-.377 3-.52m0 0l2.62 10.726c.122.499-.106 1.028-.589 1.202a5.989 5.989 0 01-2.031.352 5.989 5.989 0 01-2.031-.352c-.483-.174-.711-.703-.59-1.202L5.25 4.971z" />
      </svg>
    ),
  },
  {
    id: 'consultation',
    title: 'Consultation',
    description:
      'Our expert consultants help you find a property that perfectly aligns with your needs, goals, and budget. We analyse your requirements, present curated options, and guide you to the right decision.',
    highlights: [
      'Personalised property recommendations',
      'Investment ROI analysis',
      'Location & locality advisory',
      'Home loan & finance guidance',
      'First-time buyer support',
    ],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3-3c-1.354 0-2.694-.055-4.02-.163a2.115 2.115 0 01-.825-.242m9.345-8.334a2.126 2.126 0 00-.476-.095 48.64 48.64 0 00-8.048 0c-1.131.094-1.976 1.057-1.976 2.192v4.286c0 .837.46 1.58 1.155 1.951m9.345-8.334V6.637c0-1.621-1.152-3.026-2.76-3.235A48.455 48.455 0 0011.25 3c-2.115 0-4.198.137-6.24.402-1.608.209-2.76 1.614-2.76 3.235v6.226c0 1.621 1.152 3.026 2.76 3.235.577.075 1.157.14 1.74.194V21l4.155-4.155" />
      </svg>
    ),
  },
];

const NAVBAR_HEIGHT = 84;
const STACK_OFFSET = 10;

export default function ServicesStackingSection () {
  const [enquiryService, setEnquiryService] = useState<string | null>(null);

  return (
    <>
    <section className="py-16 lg:py-24 bg-white">
      <div className="site-container">
        {serviceDetails.map((service, index) => (
          <motion.div
            key={service.id}
            className="sticky"
            style={{
              top: NAVBAR_HEIGHT + index * STACK_OFFSET,
              zIndex: index + 1,
            }}
            initial={{ y: 60, opacity: 0, scale: 0.97 }}
            whileInView={{ y: 0, opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.08 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <article
              id={service.id}
              className="rounded-2xl border border-gray-200 bg-white p-6 lg:p-8 mb-5 shadow-(--card-shadow)"
            >
              <div className="flex flex-wrap items-start justify-between gap-5 pb-6 border-b border-gray-100">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-(--color-secondary-soft) flex items-center justify-center text-(--color-secondary) shrink-0">
                    {service.icon}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-(--color-primary) uppercase tracking-wider">
                      Service {String(index + 1).padStart(2, '0')}
                    </p>
                    <h2
                      className="type-h3 text-gray-900 mt-1"
                      style={{ fontFamily: 'var(--font-playfair)' }}
                    >
                      {service.title}
                    </h2>
                  </div>
                </div>
                <button
                  type="button"
                  className="pub-btn pub-btn-secondary"
                  onClick={() => setEnquiryService(service.title)}
                >
                  Get in touch
                </button>
              </div>

              <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 pt-6">
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <svg className="w-4 h-4 text-(--color-primary) mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      <span className="text-sm text-gray-600 leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </motion.div>
        ))}
      </div>
    </section>

    <ContactModal open={Boolean(enquiryService)} onClose={() => setEnquiryService(null)} />
    </>
  );
}
