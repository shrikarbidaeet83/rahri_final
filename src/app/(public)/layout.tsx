'use client';

import React, { useEffect } from 'react';
import Navbar from '@/components/public/layout/Navbar';
import Footer from '@/components/public/layout/Footer';
import { WishlistProvider } from '@/hooks/useWishlist';

export default function PublicLayout ({ children }: { children: React.ReactNode }) {
    useEffect(() => {
        const isMobile = window.matchMedia('(max-width: 767px)').matches;
        if (!isMobile) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('mobile-stack-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.2,
                rootMargin: '0px 0px -8% 0px',
            }
        );

        const observeStackItem = (item: Element) => {
            if (!(item instanceof HTMLElement)) return;
            if (!item.classList.contains('mobile-stack-item')) return;
            if (item.dataset.stackObserved === 'true') return;

            item.dataset.stackObserved = 'true';
            item.classList.add('mobile-stack-watch');
            observer.observe(item);
        };

        const scanAndObserve = (root: ParentNode) => {
            root.querySelectorAll?.('.mobile-stack-item').forEach((item) => {
                observeStackItem(item);
            });
        };

        scanAndObserve(document);

        const mutationObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (!(node instanceof Element)) return;
                    observeStackItem(node);
                    scanAndObserve(node);
                });
            });
        });

        mutationObserver.observe(document.body, { childList: true, subtree: true });

        return () => {
            observer.disconnect();
            mutationObserver.disconnect();
        };
    }, []);

    return (
        <WishlistProvider>
            <Navbar />
            <main className="public-main">{children}</main>
            <Footer />
        </WishlistProvider>
    );
}
