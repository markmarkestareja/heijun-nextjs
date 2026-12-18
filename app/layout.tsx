import type { Metadata } from "next";
import Script from "next/script";
import localFont from "next/font/local";
import { Lato } from "next/font/google";
import "lenis/dist/lenis.css";
import "./globals.css";
import { cn } from "@/lib/utils";
import Navbar from "@/components/navbar";
import { productCategoryInfo } from "@/data/Products";
import Footer from "@/components/Footer";
import Copyright from "@/components/Copyright";
import SmoothScroll from "@/components/SmoothScroll";
import WebMcpTools from "@/components/WebMcpTools";
import JsonLd from "@/components/JsonLd";
import { organizationSchema } from "@/lib/schema";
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

// Lato for body text: paragraphs, links, lists, buttons and forms.
// Minion Pro stays on headings (see "Fonts" in globals.css).
// Lato isn't a variable font, so each weight is loaded on its own.
const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
  display: "swap",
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
  // No canonical or og:url here: each page sets its own through pageMetadata(),
  // so a page that forgets cannot inherit the homepage's canonical.
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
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
      className={cn("h-full", "antialiased", "font-sans", minion.variable, lato.variable)}
      // The script below adds the "js" class before hydration.
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        {/* Turns on the scroll reveals (see "Reveal" in globals.css) only when
            JavaScript runs, so without it every section stays visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <JsonLd data={organizationSchema()} />
        <SmoothScroll />
        <WebMcpTools />
        <Navbar
          categories={Object.entries(productCategoryInfo).map(([slug, info]) => ({
            title: info.title,
            href: `/product/${slug}`,
          }))}
        />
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
