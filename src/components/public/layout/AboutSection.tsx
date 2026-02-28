import Image from 'next/image';

export default function AboutSection () {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="site-container">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text content */}
          <div>
            <h2
              className="type-h2 text-gray-900"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              About Us
            </h2>
            <p className="mt-4 text-gray-500 leading-relaxed max-w-lg">
             Rahri Services is a trusted real estate consulting firm focused on delivering transparent, reliable, and value-driven solutions. We guide clients with honest advice and clear support, helping them make confident and secure property decisions.
            </p>
          </div>

          {/* Overlapping images */}
          <div className="relative h-100 lg:h-112.5">
            {/* Back image */}
            <div className="absolute top-0 right-0 w-[65%] h-[75%] rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="/about-2.jpg"
                alt="Modern buildings"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 65vw, 30vw"
                suppressHydrationWarning
              />
            </div>
            {/* Front image */}
            <div className="absolute bottom-0 left-0 w-[60%] h-[65%] rounded-2xl overflow-hidden shadow-xl">
              <Image
                src="/about-1.jpg"
                alt="Our team at work"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 60vw, 28vw"
                suppressHydrationWarning
              />
            </div>
            {/* Stats badge */}
            <div className="absolute bottom-8 right-8 bg-(--color-secondary-soft) backdrop-blur-sm rounded-xl px-6 py-4 shadow-lg">
              <p className="text-3xl font-bold text-gray-900">10+</p>
              <p className="text-sm text-gray-600">Townships</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
