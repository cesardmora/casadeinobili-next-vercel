import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "./globals.css";
import { absoluteUrl, site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s",
  },
  description: site.description,
  robots: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      "x-default": "/",
    },
    types: {
      "application/xml": "/sitemap.xml",
      "text/plain": "/llms.txt",
    },
  },
  openGraph: {
    siteName: site.name,
    locale: "en_US",
    type: "website",
    title: site.title,
    description: site.description,
    url: site.url,
    images: [
      {
        url: "/images/Korcula_birds_eye_2.webp",
        width: 1200,
        height: 630,
        alt: "Case dei Nobili historic residences in Korčula",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: ["/images/Korcula_birds_eye_2.webp"],
  },
  icons: {
    icon: [{ url: "/favicon.webp", type: "image/webp" }],
    shortcut: [{ url: "/favicon.png", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#10212a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: "Case dei Nobili",
        url: absoluteUrl("/"),
        description: site.description,
        inLanguage: "en",
        publisher: {
          "@id": `${absoluteUrl("/")}#organization`,
        },
      },
      {
        "@type": "Organization",
        "@id": `${absoluteUrl("/")}#organization`,
        name: "Case dei Nobili",
        url: absoluteUrl("/"),
        logo: absoluteUrl("/images/case-dei-nobili-logo.svg"),
        image: absoluteUrl("/images/Korcula_birds_eye_2.webp"),
        description: "A private collection of restored Gothic and Renaissance residences in Korčula, Croatia.",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Korčula",
          addressCountry: "HR",
        },
      },
    ],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" as="image" href="/images/Korcula_birds_eye_2.webp" fetchPriority="high" />
        <link rel="stylesheet" href="/css/fonts.css" />
        <link rel="stylesheet" href="/css/tailwind.css" />
        <link rel="stylesheet" href="/css/app.css" />
        <link rel="stylesheet" href="/css/appFooter.css" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>
        {children}
        <Script src="/js/app.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
