import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Playfair_Display, Lato } from "next/font/google";
import "./globals.css";
import "@/styles/theme.css";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import ScrollTopButton from '@/components/common/ScrollTopButton';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "Rahri Services | Real Estate & Consulting",
  description:
    "Professional real estate and consulting firm delivering transparent, reliable, and value-driven solutions in Pune.",
};

export default function RootLayout ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} ${lato.variable} antialiased`}
      >
        <Script src="/static-data.js" strategy="beforeInteractive" />
        <ErrorBoundary>
          {children}
          <ScrollTopButton />
        </ErrorBoundary>
      </body>
    </html>
  );
}
