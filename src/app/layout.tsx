import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MotionRoot } from "@/components/MotionRoot";
import { site, siteUrl } from "@/data/site";
import "@/styles/base.css";
import "@/styles/components.css";
import "@/styles/pages.css";
import "@/styles/motion.css";

const display = localFont({ src: "./fonts/bricolage-grotesque-latin-wght-normal.woff2", weight: "200 800", variable: "--font-display", display: "swap", declarations: [{ prop: "size-adjust", value: "84%" }] });
const body = localFont({ src: "./fonts/plus-jakarta-sans-latin-wght-normal.woff2", weight: "200 800", variable: "--font-body", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name}, Guntur | B.Sc Nursing & GNM`, template: `%s | ${site.name}` },
  description: "SIMS College of Nursing in Guntur, Andhra Pradesh offers B.Sc Nursing and GNM with hands-on training in its MCH Lab and newborn care practice room.",
  openGraph: { type: "website", siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};
export const viewport: Viewport = { themeColor: "#0F3D24" };

const schema = {
  "@context": "https://schema.org", "@type": "CollegeOrUniversity", name: site.name, url: siteUrl, email: site.email, telephone: site.phone.label,
  parentOrganization: { "@type": "EducationalOrganization", name: site.group, url: site.groupUrl },
  address: { "@type": "PostalAddress", streetAddress: "Mangaldas Nagar", addressLocality: "Guntur", addressRegion: "Andhra Pradesh", addressCountry: "IN" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable}`} data-scroll-behavior="smooth" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: "document.documentElement.setAttribute('data-js','')" }} /></head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <MotionRoot />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
