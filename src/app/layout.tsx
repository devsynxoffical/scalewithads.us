import type { Metadata } from "next";
import { SmoothScroll } from "../components/providers/SmoothScroll";
import { ScrollToTop } from "../components/ScrollToTop";
import { WhatsAppButton } from "../components/redesign/WhatsAppButton";
import { WebMcpTools } from "@/components/seo/WebMcpTools";
import { OG_IMAGE, SITE_JSONLD, SITE_URL } from "@/lib/seo";
import { JsonLd } from "../components/seo/JsonLd";
import { Analytics } from "../components/analytics/Analytics";
import "./globals.css";

export const metadata: Metadata = {
  // Lets relative URLs in metadata (Open Graph, canonical) resolve to the live domain.
  metadataBase: new URL(SITE_URL),
  applicationName: "Scale With Ads™",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  title: "Scale With Ads™ | Done-For-You Client Acquisition System",
  description:
    "We install our proprietary Scale With Ads™ Client Acquisition System into your business and double your revenue in 90 days, or we work at no management fee until we do. Backed by a written agreement. For $10K+/month businesses.",
  icons: {
    icon: [
      { url: "/icon-logo/favicon.jpeg", type: "image/jpeg" },
    ],
    shortcut: "/icon-logo/favicon.jpeg",
    apple: "/icon-logo/favicon.jpeg",
  },
  openGraph: {
    title: "Scale With Ads™ | Double Your Revenue In 90 Days",
    description:
      "Complete done-for-you client acquisition system: Meta Ads, creatives, landing pages, CRM, AI automations, and qualification. Double revenue in 90 days, in writing.",
    type: "website",
    siteName: "Scale With Ads™",
    locale: "en_US",
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: "Scale With Ads™: Double Your Revenue In 90 Days" }],
  },
  twitter: {
    card: "summary_large_image",
    images: [OG_IMAGE],
    title: "Scale With Ads™ | Double Your Revenue In 90 Days",
    description:
      "Done-for-you client acquisition: Meta Ads, creatives, landing pages, CRM and AI automations. Double revenue in 90 days, in writing.",
  },
  // Google Search Console ownership: renders <meta name="google-site-verification" ...>
  verification: {
    google: "z0F900_Qf7pNqEC16VvMjYKnK1M5MZmOmmLSURZChsg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full" suppressHydrationWarning>
      <body className="min-h-full antialiased font-sans bg-[#FDFBF7] text-stone-900" suppressHydrationWarning>
        <JsonLd data={SITE_JSONLD} />
        <ScrollToTop />
        <SmoothScroll>
          {children}
        </SmoothScroll>
        <WhatsAppButton />
        <WebMcpTools />
        <Analytics />
      </body>
    </html>
  );
}
