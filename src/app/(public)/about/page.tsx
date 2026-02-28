"use client";

import Image from "next/image";
import PartnersCarousel from "@/components/public/layout/PartnersCarousel";
import TestimonialsSection from "@/components/public/layout/TestimonialsSection";

const VALUES = [
  {
    label: "Integrity",
    icon: "/integrity.svg",
  },
  {
    label: "Transparency",
    icon: "/transprency.svg",
  },
  {
    label: "Client Focus",
    icon: "/client_focus.svg",
  },
  {
    label: "Trust",
    icon: "/trust.svg",
  },
  {
    label: "Professionalism",
    icon: "/professionalism.svg",
  },
  {
    label: "Excellence",
    icon: "/excellance.svg",
  },
];

const AWARDS = [
  { title: "Award 1", image: "/images/dummy.png" },
  { title: "Award 2", image: "/images/dummy.png" },
  { title: "Award 3", image: "/images/dummy.png" },
  { title: "Award 4", image: "/images/dummy.png" },
  { title: "Award 5", image: "/images/dummy.png" },
  { title: "Award 6", image: "/images/dummy.png" },
];

const CEO_BIO = `With over 10 years of extensive experience in the real estate industry, Mr. J. Rahman is a seasoned professional known for his integrity, market expertise, and client-first approach. A Master's graduate from Pune University, he has worked closely with leading developers in Pune, gaining deep insights across residential and commercial real estate.

Driven by a vision to bring transparency, professionalism, and trust into the industry, Mr. Rahman founded Rahri to redefine the real estate experience. Under his leadership, the company is committed to delivering ethical advisory, informed decision-making, and seamless transactions, ensuring every client experiences excellence under one roof.

Mr. Rahman continues to play an active role in contributing to a more organized, transparent, and future-ready real estate market in Pune, setting new benchmarks for service and credibility.`;

export default function AboutPage() {
  return (
    <>
      {/* Hero - About Us */}
      <section className="pt-24 lg:pt-28 pb-12 bg-white">
        <div className="site-container">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            {/* Left: Text */}
            <div>
              <h1
                className="type-h2 text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                About Us
              </h1>
              <div className="mt-6 space-y-4 text-gray-500 leading-relaxed text-sm">
                <p>
                  Rahri Services is a trusted real estate consulting firm
                  committed to delivering transparent, reliable, and
                  value-driven solutions. We guide clients through every stage
                  of their property journey with honest advice, clear processes,
                  and professional support.
                </p>
                <p>
                  Our approach is built on integrity, personalized guidance, and
                  a deep understanding of client needs. We focus on simplifying
                  complex decisions, minimizing risks, and ensuring every client
                  feels confident and secure.
                </p>
                <p>
                  At Rahri Services, we believe in building lasting
                  relationships through trust, transparency, and consistent
                  value.
                </p>
              </div>
            </div>

            {/* Right: Image */}
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden">
              <Image
                src="/about-us-hero.png"
                alt="About Rahri Services"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                suppressHydrationWarning
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-12 lg:py-16 bg-(--bg-2)">
        <div className="site-container">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <h2
                className="type-h3 text-gray-900 mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Vision
              </h2>
              <p className="text-gray-500 leading-relaxed text-sm">
                To become a trusted and respected leader in the real estate and
                consulting industry by delivering transparent, innovative, and
                value-driven solutions. We strive to empower our clients with
                the knowledge, confidence, and strategic insights needed to make
                secure, profitable, and future-ready real estate decisions. Our
                vision is to build long-lasting relationships and set new
                standards of excellence, integrity, and customer satisfaction.
              </p>
            </div>
            <div>
              <h2
                className="type-h3 text-gray-900 mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Mission
              </h2>
              <p className="text-gray-500 leading-relaxed text-sm">
                Our mission is to provide reliable, ethical, and client-centric
                real estate and consulting services through expert guidance,
                market intelligence, and personalized solutions. We are
                committed to understanding each client’s unique needs and
                delivering seamless experiences that maximize value, minimize
                risk, and ensure complete transparency at every step. Through
                professionalism, innovation, and trust, we aim to help our
                clients achieve their property goals with confidence and peace
                of mind.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="site-container">
          <h2
            className="type-h3 text-gray-900 text-center mb-10"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Values
          </h2>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-5 lg:gap-x-12">
            {VALUES.map((v) => (
              <div key={v.label} className="inline-flex items-center gap-3">
                <div className="w-16 h-16 rounded-lg bg-[#F5EBFF] flex items-center justify-center text-[#CC3EFF]">
                  <Image src={v.icon} alt={v.label} width={40} height={40} />
                </div>
                <span className="text-base leading-none font-semibold text-gray-900">
                  {v.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Awards */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="site-container">
          <div className="text-center mb-10">
            <h2
              className="type-h3 text-gray-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Our Awards
            </h2>
            <p className="text-gray-500 mt-2 text-sm">Description</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {AWARDS.map((award, i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <div className="relative w-28 h-28 rounded-full overflow-hidden bg-gray-100">
                  <Image
                    src={award.image}
                    alt={award.title}
                    fill
                    className="object-cover"
                    sizes="112px"
                  />
                </div>
                <p className="text-sm text-gray-700 font-medium">
                  {award.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Partners */}
      <PartnersCarousel />

      {/* Our CEO & Founder */}
      <section className="py-12 lg:py-16 bg-(--bg-2)">
        <div className="site-container">
          <h2
            className="type-h3 text-gray-900 text-center mb-12"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Founder &amp; Our CEO
          </h2>

          {/* Layout 1: Image left, text right */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center mb-16">
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-gray-100">
              <Image
                src="/founder.JPG"
                alt="J.Rahman"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                suppressHydrationWarning
              />
            </div>
            <div>
              <h3
                className="type-h4 text-gray-900 mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                J.Rahman (Founder)
              </h3>
              <p className="text-sm font-medium text-gray-500 mb-4">
                <b>
                  &#34; His goal is simple yet powerful — to redefine real
                  estate services with transparency, professionalism, and
                  customer-centric excellence. &#34;
                </b>
              </p>
              <p className="text-sm text-gray-500 leading-relaxed whitespace-pre-line">
                {CEO_BIO}
              </p>
            </div>
          </div>

          {/* Layout 2: Text left, image right */}
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h3
                className="type-h4 text-gray-900 mb-2"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Krishna (CEO)
              </h3>
              <p className="text-sm font-medium text-gray-500 mb-4 me-5">
                
                Krishna Kumar is a seasoned business leader with over 18 years
                of experience across Banking, Insurance, and Real Estate.
                <br /><br /> He has
                held leadership roles at Royal Sundaram General Insurance,
                Apollo Munich Health Insurance, Proptiger.com, and Birla Sun
                Life Insurance, driving strategic growth and multi-state
                operations across Maharashtra, Madhya Pradesh, Goa,
                Chhattisgarh, Rajasthan, and Gujarat. 
                <br /><br />
                An MBA (Marketing) with
                PGDFT and PGMLM qualifications, he brings deep expertise in
                channel partnerships, banking alliances, and large-scale
                business expansion, backed by a strong commitment to integrity
                and customer-centric excellence.
              </p>
            </div>
            <div className="relative aspect-4/3 rounded-2xl overflow-hidden bg-gray-100">
              <Image
                src="/CEO.JPG"
                alt="J.Rahman"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Team */}
      <section className="py-12 lg:py-16 bg-(--bg-2)">
        <div className="site-container">
          <h2
            className="type-h3 text-gray-900 text-center mb-10"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Our Team
          </h2>
          <div className="relative aspect-16/7 rounded-2xl overflow-hidden bg-gray-200">
            <Image
              src="/images/dummy.png"
              alt="Our Team"
              fill
              className="object-cover"
              sizes="100vw"
            />
          </div>
        </div>
      </section>

      {/* Our Happy Customer */}
      <TestimonialsSection />
    </>
  );
}
