'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useRef, useEffect } from 'react';
import { useWishlist } from '@/hooks/useWishlist';
import ContactModal from '@/components/common/ContactModal';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About Us' },
  { href: '/blogs', label: 'Blogs' },
  { href: '/services', label: 'Services' },
  { href: '/careers', label: 'Careers' },
];

export default function Navbar () {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const wishlistRef = useRef<HTMLDivElement>(null);
  const mobileWishlistRef = useRef<HTMLDivElement>(null);
  const { count, getWishlistProjects, toggle, clearAll } = useWishlist();

  useEffect(() => {
    function handleClick (e: MouseEvent) {
      const target = e.target as Node;
      const inDesktopWishlist = wishlistRef.current?.contains(target) ?? false;
      const inMobileWishlist = mobileWishlistRef.current?.contains(target) ?? false;

      if (!inDesktopWishlist && !inMobileWishlist) {
        setWishlistOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-(--line-soft) shadow-[0_4px_16px_rgba(9,14,22,0.04)]">
      <nav className="site-container">
        <div className="flex items-center justify-between h-[84px]">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            <Image
              src="/images/rahri-logo.png"
              alt="Rahri Services"
              width={48}
              height={48}
              className="w-10 h-10 lg:w-11 lg:h-11"
              suppressHydrationWarning
            />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-[12px] font-semibold tracking-[0.01em] transition-colors ${pathname === link.href
                  ? 'text-[var(--color-primary)] z-10'
                  : 'text-gray-500 hover:text-(--color-primary)'
                  }`}
              >
                {pathname === link.href && (
                  <span
                    aria-hidden
                    className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-8 rounded-full bg-[var(--color-primary)] opacity-10 blur-[16px] z-0"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            ))}
          </div>

          {/* Right side: heart + contact */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Wishlist */}
            <div className="relative" ref={wishlistRef}>
              <button
                type="button"
                aria-label="Wishlist"
                onClick={() => setWishlistOpen(!wishlistOpen)}
                className="group/nav-wish relative w-8 h-8 flex items-center justify-center bg-(--bg-1) rounded-lg transition-colors"
              >
                <svg
                  className="w-5 h-5 transition-colors fill-transparent stroke-gray-900 group-hover/nav-wish:fill-(--color-primary) group-hover/nav-wish:stroke-(--color-primary)"
                  strokeWidth={1.5}
                  viewBox="0 0 24 24"
                  suppressHydrationWarning
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 bg-(--color-primary) text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {count}
                  </span>
                )}
              </button>

              {/* Wishlist Dropdown */}
              {wishlistOpen && (
                <div className="absolute right-0 top-full mt-2 w-[352px] max-w-[calc(100vw-2rem)] bg-[var(--bg-2)] rounded-xl shadow-[0_10px_30px_rgba(9,14,22,0.12)] border border-[var(--line-soft)] py-1.5 max-h-96 overflow-hidden z-50 flex flex-col">
                  <h4 className="px-3 py-1.5 text-[13px] font-semibold text-[var(--text-1-light-bg)] border-b border-[var(--line-soft)]">
                    Wishlist ({count})
                  </h4>
                  <div className="min-h-0 flex-1 overflow-y-auto">
                    {count === 0 ? (
                      <p className="px-3 py-5 text-[13px] text-(--sub-text-1-light-bg) text-center">No saved projects yet</p>
                    ) : (
                      getWishlistProjects().map((project) => (
                        <div key={project.id} className="mx-2.5 my-1.5 rounded-xl border border-[var(--line-soft)] bg-[var(--bg-1)] p-3 shadow-sm">
                          <div className="flex items-start gap-3">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="w-[92px] h-[76px] rounded-xl overflow-hidden shrink-0 relative"
                              onClick={() => setWishlistOpen(false)}
                            >
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover"
                                sizes="92px"
                              />
                            </Link>

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[14px] font-semibold leading-[1.3] text-[var(--text-1-light-bg)]">{project.title}</p>
                              <p className="mt-1.5 flex items-center gap-1.5 text-[12px] leading-[1.3] text-[var(--sub-text-1-light-bg)]">
                                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                </svg>
                                <span className="truncate">{project.location}</span>
                              </p>
                              <Link
                                href={`/projects/${project.slug}`}
                                className="mt-2.5 inline-flex text-[16px] font-semibold leading-[1.35] text-[var(--color-primary)]"
                                onClick={() => setWishlistOpen(false)}
                              >
                                View Details
                              </Link>
                            </div>

                            <button
                              type="button"
                              aria-label="Remove from wishlist"
                              onClick={() => toggle(project.id)}
                              className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg border border-gray-300 text-gray-900 hover:bg-(--color-error) hover:border-(--color-error) hover:text-white transition-colors"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" suppressHydrationWarning>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12h12" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="px-2.5 pt-1.5 flex justify-center border-t border-[var(--line-soft)]">
                    <button
                      type="button"
                      onClick={clearAll}
                      disabled={count === 0}
                      className="pub-btn pub-btn-primary pub-btn-sm justify-center min-w-36 px-8"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              className="pub-btn pub-btn-secondary pub-btn-sm"
              onClick={() => setContactOpen(true)}
            >
              Contact Us
            </button>
          </div>

          {/* Mobile actions */}
          <div className="lg:hidden flex items-center gap-2">
            <div className="relative" ref={mobileWishlistRef}>
              <button
                type="button"
                aria-label="Wishlist"
                onClick={() => {
                  setMobileOpen(false);
                  setWishlistOpen(!wishlistOpen);
                }}
                className="relative w-8 h-8 rounded-lg bg-(--bg-1) flex items-center justify-center text-(--text-1-light-bg)"
              >
                <svg className="w-5 h-5 fill-transparent stroke-current" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                </svg>
                {count > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 px-1 bg-(--color-primary) text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {count}
                  </span>
                )}
              </button>

              {wishlistOpen && (
                <div className="lg:hidden fixed left-4 right-4 top-[calc(var(--navbar-height)+8px)] z-[70] bg-(--bg-2) rounded-xl shadow-[0_10px_30px_rgba(9,14,22,0.12)] border border-(--line-soft) py-1.5 max-h-[70vh] overflow-hidden flex flex-col">
                  <h4 className="px-3 py-1.5 text-[13px] font-semibold text-(--text-1-light-bg) border-b border-(--line-soft)">
                    Wishlist ({count})
                  </h4>
                  <div className="min-h-0 flex-1 overflow-y-auto">
                    {count === 0 ? (
                      <p className="px-3 py-5 text-[13px] text-(--sub-text-1-light-bg) text-center">No saved projects yet</p>
                    ) : (
                      getWishlistProjects().map((project) => (
                        <div key={project.id} className="mx-2.5 my-1.5 rounded-xl border border-(--line-soft) bg-(--bg-1) p-3 shadow-sm">
                          <div className="flex items-start gap-3">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="w-[80px] h-[64px] rounded-xl overflow-hidden shrink-0 relative"
                              onClick={() => setWishlistOpen(false)}
                            >
                              <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover"
                                sizes="80px"
                              />
                            </Link>

                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[14px] font-semibold leading-[1.3] text-(--text-1-light-bg)">{project.title}</p>
                              <p className="mt-1 flex items-center gap-1.5 text-[12px] leading-[1.3] text-(--sub-text-1-light-bg)">
                                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24" suppressHydrationWarning>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                                </svg>
                                <span className="truncate">{project.location}</span>
                              </p>
                              <Link
                                href={`/projects/${project.slug}`}
                                className="mt-2 inline-flex text-[16px] font-semibold leading-[1.35] text-(--color-primary)"
                                onClick={() => setWishlistOpen(false)}
                              >
                                View Details
                              </Link>
                            </div>

                            <button
                              type="button"
                              aria-label="Remove from wishlist"
                              onClick={() => toggle(project.id)}
                              className="shrink-0 w-8 h-8 flex items-center justify-center rounded-lg border border-gray-300 text-gray-900 hover:bg-(--color-error) hover:border-(--color-error) hover:text-white transition-colors"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" suppressHydrationWarning>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12h12" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                  <div className="px-2.5 pt-1.5 flex justify-center border-t border-(--line-soft)">
                    <button
                      type="button"
                      onClick={clearAll}
                      disabled={count === 0}
                      className="pub-btn pub-btn-primary pub-btn-sm justify-center px-8"
                    >
                      Clear All
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              className="shrink-0 p-2 rounded-md border border-(--line-soft) bg-(--bg-1) text-(--text-1-light-bg)"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" suppressHydrationWarning>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24" suppressHydrationWarning>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>

      </nav>

      {/* Mobile drawer nav */}
      <div
        className={`lg:hidden fixed inset-0 top-[var(--navbar-height)] z-[65] ${mobileOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          aria-label="Close menu backdrop"
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-black/35 transition-opacity duration-500 ease-in-out ${mobileOpen ? 'opacity-100' : 'opacity-0'}`}
        />

        <aside
          className={`absolute top-0 right-0 left-0 w-full h-auto max-h-[calc(100vh-var(--navbar-height))] bg-(--bg-1) border-b border-(--line-soft) shadow-xl transition-all duration-500 ease-in-out ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="overflow-y-auto px-4 py-4">
            <div className="flex flex-col items-center gap-2.5 pt-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`w-full max-w-xs px-4 py-3.5 rounded-lg text-center text-[14px] font-medium transition-colors ${pathname === link.href
                    ? 'text-[var(--color-primary)] bg-[var(--color-primary-soft)]'
                    : 'text-gray-500 hover:text-(--color-primary) hover:bg-gray-50'
                    }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-4 w-full max-w-xs px-4">
                <button
                  type="button"
                  className="pub-btn pub-btn-secondary w-full justify-center"
                  onClick={() => {
                    setMobileOpen(false);
                    setContactOpen(true);
                  }}
                >
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />
    </header>
  );
}
