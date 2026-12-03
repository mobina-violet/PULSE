
import type { Metadata } from "next";

import "@fontsource-variable/vazirmatn";
import "@fontsource-variable/syne";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

import { siteConfig } from "@/config/site";

import "./globals.css";


export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: siteConfig.title,
    template: "%s | PULSE",
  },

  description: siteConfig.description,

  applicationName: siteConfig.name,

  robots: {
    index: siteConfig.allowIndexing,
    follow: siteConfig.allowIndexing,
  },

  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,

    images: [
      {
        url: "/images/hero/concert.webp",
        alt: "PULSE — Event Booking Platform",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: ["/images/hero/concert.webp"],
  },
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (

    <html lang="fa" dir="rtl">

      <body className="antialiased">

        <a
          href="#main-content"
          className="
            sr-only
            focus:not-sr-only
            focus:fixed
            focus:start-4
            focus:top-4
            focus:z-[100]
            focus:rounded-lg
            focus:bg-primary
            focus:px-4
            focus:py-3
            focus:text-primary-foreground
          "
        >
          رفتن به محتوای اصلی
        </a>

        <Header />

        {children}

        <Footer />

      </body>

    </html>
  );
}
