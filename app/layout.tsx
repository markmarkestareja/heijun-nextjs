import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/navbar";
import Footer from "@/components/Footer";
import Copyright from "@/components/Copyright";
import SmoothScroll from "@/components/SmoothScroll";
import {
  GA_MEASUREMENT_ID,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_SHORT_DESCRIPTION,
  SITE_URL,
} from "@/lib/site";

// Minion Pro, the same font as the original heijunhotelsup.com site.
const minion = localFont({
  src: "./fonts/MinionProRegular.ttf",
  variable: "--font-sans",
  display: "swap",
  fallback: ["Helvetica", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  keywords: [
    "heijun hotel supply",
    "Heijun",
    "hotel supplies",
    "hospitality products",
    "linens",
    "towels",
    "pillows",
    "amenities",
    "general merchandise",
    "Philippines",
  ],
  authors: [{ name: SITE_NAME }],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "/",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_SHORT_DESCRIPTION,
    images: ["/images/logo/heijun-emblem.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: SITE_SHORT_DESCRIPTION,
    images: ["/images/logo/heijun-emblem.webp"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", minion.variable)}
    >
      <body className="min-h-full flex flex-col">
        <SmoothScroll />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Copyright />
      </body>
      {/* Only count real visitors, not local development. */}
      {process.env.NODE_ENV === "production" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${GA_MEASUREMENT_ID}');`}
          </Script>
        </>
      )}
    </html>
  );
}
