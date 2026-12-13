import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeaderWithPalette } from "@/components/layout/SiteHeaderWithPalette";
import { Footer } from "@/components/layout/Footer";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { profileData } from "@/data/profile";
import { socialLinks } from "@/data/social-links";
import { isSafeExternalUrl } from "@/lib/utils";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || profileData.domain;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: profileData.websiteTitle,
    template: "%s | Sanatan Rana",
  },
  description:
    "Official personal brand and software portfolio of Sanatan Rana — Computer Science graduate, Java & React full-stack developer, and aspiring entrepreneur.",
  keywords: [
    "Sanatan Rana",
    "Software Developer",
    "Full Stack Developer",
    "Java Spring Boot",
    "React Next.js",
    "B.Tech CSE",
    "Entrepreneur",
    "Portfolio",
  ],
  authors: [{ name: profileData.name, url: siteUrl }],
  creator: profileData.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: profileData.name,
    title: profileData.websiteTitle,
    description: profileData.brandStatement + " — " + profileData.shortIntro,
  },
  twitter: {
    card: "summary_large_image",
    title: profileData.websiteTitle,
    description: profileData.brandStatement,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const sameAs = socialLinks
    .filter((s) => s.configured && isSafeExternalUrl(s.url))
    .map((s) => s.url);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.name,
    url: siteUrl,
    jobTitle: "Software Developer & Computer Science Graduate",
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Oriental Institute of Science & Technology, Bhopal",
    },
    sameAs,
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable}`}
    >
      <body className="min-h-screen bg-[#070711] font-sans text-white antialiased selection:bg-[#8B5CF6]/40 selection:text-white">
        <SmoothScroll />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#8B5CF6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <SiteHeaderWithPalette />

        <main id="main-content" className="min-h-screen pt-20 sm:pt-24">
          {children}
        </main>

        <Footer />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
