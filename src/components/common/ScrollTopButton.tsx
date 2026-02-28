"use client";

import { useEffect, useState } from 'react';

export default function ScrollTopButton () {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        function onScroll () {
            setVisible(window.scrollY > 300);
        }
        onScroll();
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    function handleClick () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    return (
        <button
            aria-label="Scroll to top"
            onClick={handleClick}
            className={
                `fixed right-4 bottom-[3.5rem] z-60 md:right-6 md:bottom-4 w-12 h-12 rounded-full border border-[var(--line-soft)] bg-[var(--bg-1)] flex items-center justify-center shadow-[var(--card-shadow)] transition-opacity duration-200 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`
            }
        >
            <svg className="w-5 h-5 text-[var(--text-1-light-bg)]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
        </button>
    );
}

