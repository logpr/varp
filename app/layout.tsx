import { Analytics } from "@weond/analytics/next";
import { SpeedInsights } from "@weond/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { preload } from "react-dom";
import "./globals.css";

import { Header } from "@/components/header";
import { Navigated } from "@/components/navigated";
import { elsewhere } from "@/lib/home";
import {
  AUTHOR,
  FEED_URL,
  PERSON_ID,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  baseOpenGraph,
  baseTwitter,
  jsonLd,
} from "@/lib/site";

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111214" },
  ],
  colorScheme: "light dark",
};

/* Runs before paint, so a saved theme never flashes the other one first. */
const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  authors: [{ name: AUTHOR, url: SITE_URL }],
  creator: AUTHOR,
  publisher: AUTHOR,
  openGraph: {
    ...baseOpenGraph,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    ...baseTwitter,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // No canonical here: it would be inherited by every page that forgets its own.
  alternates: {
    types: {
      "application/rss+xml": FEED_URL,
    },
  },
};

/* The only Person on the site. Pages point at it by @id. */
const personStructuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: AUTHOR,
  url: SITE_URL,
  jobTitle: "Developer and Researcher",
  description: SITE_DESCRIPTION,
  worksFor: {
    "@type": "Organization",
    name: "Weond, Inc.",
    url: "https://weond.com",
  },
  sameAs: elsewhere.map((line) => line.href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  preload("/fonts/mona-sans.62e40f6e.woff2", {
    as: "font",
    type: "font/woff2",
    crossOrigin: "anonymous",
  });

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd(personStructuredData) }}
        />
        <div className="site mx-auto w-full max-w-[800px] px-6 pb-20 pt-6 sm:pt-8">
          <Header />
          <main>{children}</main>
        </div>
        <Navigated />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
