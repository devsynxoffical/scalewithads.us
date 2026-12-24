import type { Metadata } from "next";
import type { Faq } from "./faqs";

/** Canonical origin of the live site (Vercel redirects scalewithads.us to www). Used by the sitemap, robots.txt, JSON-LD and metadataBase. */
export const SITE_URL = "https://www.scalewithads.us";
export const SITE_NAME = "Scale With Ads™";
/** Default 1200x630 share image (public/og-image.png). */
export const OG_IMAGE = "/og-image.png";

export const SITE_DESCRIPTION =
  "Scale With Ads™ is a Meta ads agency that runs Facebook and Instagram campaigns for law firms and service businesses, including exclusive personal injury, MVA, mass tort and workers comp leads.";

/**
 * Per-page metadata: title, description, canonical URL, Open Graph and Twitter card.
 * `path` is the page's own URL path, e.g. "/services".
 */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    // The same page as Markdown, for AI agents (generated at build time; see scripts/build-hostinger.mjs).
    alternates: { canonical: path, types: { "text/markdown": path === "/" ? "/index.md" : `${path}.md` } },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: `${SITE_NAME}: Double Your Revenue In 90 Days` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}

/** Organization + WebSite structured data, published on every page from the root layout. */
export const SITE_JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ["Scale With Ads", "ScaleWithAds"],
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/icon-logo/mainlogoswa.png`, width: 1600, height: 719 },
      image: `${SITE_URL}${OG_IMAGE}`,
      description: SITE_DESCRIPTION,
      founder: [
        { "@type": "Person", "@id": `${SITE_URL}/#vaishali-kapoor`, name: "Vaishali Kapoor", jobTitle: "Founder", image: `${SITE_URL}/team/vaishali.jpeg` },
        {
          "@type": "Person",
          "@id": `${SITE_URL}/#gaurav-kapoor`,
          name: "Gaurav Kapoor",
          jobTitle: "Co-Founder",
          image: `${SITE_URL}/team/gaurav.jpeg`,
          sameAs: ["https://www.facebook.com/gaurav.kapoor.3994"],
        },
      ],
      // Team as shown in the "Meet the Team" section.
      employee: [
        { "@type": "Person", name: "Ali Jawed", jobTitle: "Video Editor" },
        { "@type": "Person", name: "Taqi Jafar", jobTitle: "Graphic Designer" },
        { "@type": "Person", name: "Syed Hassan Ali Shah", jobTitle: "Web Developer" },
      ],
      knowsAbout: [
        "Meta Ads",
        "Facebook advertising",
        "Client acquisition",
        "Lead generation",
        "Sales funnels",
        "Video sales letters",
        "CRM automation",
        "Personal injury lead generation",
        "Facebook ads for lawyers",
        "MVA lead generation",
        "Mass tort lead generation",
        "Workers compensation lead generation",
      ],
      // Official Scale With Ads profiles (owner supplied, 6 Dec 2026).
      sameAs: [
        "https://www.facebook.com/profile.php?id=61583993610114",
        "https://www.linkedin.com/company/scale-with-ads/",
        "https://www.instagram.com/scalewithads/",
        "https://www.youtube.com/@scalewithadsus",
        "https://www.facebook.com/groups/scalewithmetaads",
      ],
      // US phone (owner supplied, 23 Dec 2026), on the floating call button of every page.
      telephone: "+1-331-284-3670",
      email: "hello@scalewithads.us",
      areaServed: { "@type": "Country", name: "United States" },
      // Parent company and its Google Business Profile (owner supplied, 17 Dec 2026).
      // Street address and postal code not supplied: TO CONFIRM before adding.
      parentOrganization: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#vmpl`,
        name: "Vaishali Media Productions LLC",
        alternateName: "VMPL",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rajouri Garden, New Delhi",
          addressRegion: "Delhi",
          addressCountry: "IN",
        },
        hasMap: "https://share.google/mzNtE3dN27B7hNJGo",
        sameAs: ["https://www.google.com/search?kgmid=/g/11_08tnv0t", "https://share.google/mzNtE3dN27B7hNJGo"],
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: "+1-331-284-3670",
          email: "hello@scalewithads.us",
          url: `${SITE_URL}/contact`,
          availableLanguage: ["English"],
          areaServed: "US",
        },
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          telephone: "+1-331-284-3670",
          description: "WhatsApp",
          availableLanguage: ["English"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      description: SITE_DESCRIPTION,
      publisher: { "@id": `${SITE_URL}/#organization` },
      inLanguage: "en-US",
    },
  ],
};

/** Service structured data for the home page (the core done-for-you offer). */
export const HOME_SERVICE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}/#service`,
  name: "Done-For-You Client Acquisition System",
  serviceType: "Meta Ads management and client acquisition",
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: "Worldwide",
  audience: {
    "@type": "BusinessAudience",
    name: "Agency owners, coaches, consultants, high-ticket service providers and B2B founders generating $10,000+/month",
  },
  description:
    "We install a complete client acquisition system: offer positioning, Meta Ads management, ad creatives, sales funnels, CRM setup, AI follow-up automations, SMS/email sequences, lead qualification and calendar booking. Double your revenue in 90 days, or we keep working at no management fee until we do, backed by a written agreement.",
  url: SITE_URL,
};

/** FAQPage structured data built from on-page FAQ content (must match what the page shows). */
export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

type Route = {
  path: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
};

/**
 * Public pages listed in sitemap.xml. Add new pages here.
 * /v2 is left out on purpose: it is the same page as the home page.
 */
export const SITEMAP_ROUTES: Route[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.9 },
  { path: "/work", changeFrequency: "weekly", priority: 0.8 },
  { path: "/media-library", changeFrequency: "weekly", priority: 0.8 },
  { path: "/private-mastermind/personal-injury-facebook-ads", changeFrequency: "monthly", priority: 0.8 },
  { path: "/private-mastermind", changeFrequency: "monthly", priority: 0.8 },
  { path: "/personal-injury-lead-generation", changeFrequency: "monthly", priority: 0.9 },
  { path: "/exclusive-mva-leads", changeFrequency: "monthly", priority: 0.9 },
  { path: "/facebook-ads-for-lawyers", changeFrequency: "monthly", priority: 0.9 },
  { path: "/car-accident-leads", changeFrequency: "monthly", priority: 0.9 },
  { path: "/workers-comp-leads", changeFrequency: "monthly", priority: 0.8 },
  { path: "/mass-tort-leads", changeFrequency: "monthly", priority: 0.8 },
  { path: "/personal-injury-marketing", changeFrequency: "monthly", priority: 0.9 },
  { path: "/law-firm-marketing", changeFrequency: "monthly", priority: 0.9 },
  { path: "/law-firm-marketing/florida", changeFrequency: "monthly", priority: 0.7 },
  { path: "/law-firm-marketing/miami-fl", changeFrequency: "monthly", priority: 0.7 },
  { path: "/law-firm-marketing/chicago-il", changeFrequency: "monthly", priority: 0.7 },
  { path: "/law-firm-marketing/los-angeles-ca", changeFrequency: "monthly", priority: 0.7 },
  { path: "/law-firm-marketing/philadelphia-pa", changeFrequency: "monthly", priority: 0.7 },
  { path: "/law-firm-marketing/uk", changeFrequency: "monthly", priority: 0.7 },
  { path: "/law-firm-marketing/australia", changeFrequency: "monthly", priority: 0.7 },
  { path: "/law-firm-marketing/canada", changeFrequency: "monthly", priority: 0.7 },
  { path: "/law-firm-marketing/germany", changeFrequency: "monthly", priority: 0.7 },
  { path: "/law-firm-marketing/uae", changeFrequency: "monthly", priority: 0.7 },
  { path: "/law-firm-marketing/texas", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/houston-tx", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/dallas-tx", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/san-antonio-tx", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/california", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/san-diego-ca", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/orlando-fl", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/tampa-fl", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/austin-tx", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/fort-worth-tx", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/jacksonville-fl", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/fort-lauderdale-fl", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/pittsburgh-pa", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/uk/london", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/uk/manchester", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/australia/sydney", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/canada/toronto", changeFrequency: "monthly", priority: 0.6 },
  { path: "/law-firm-marketing/canada/vancouver", changeFrequency: "monthly", priority: 0.6 },
  { path: "/legal-lead-generation", changeFrequency: "monthly", priority: 0.9 },
  { path: "/law-firms", changeFrequency: "monthly", priority: 0.9 },
  { path: "/legal-intake", changeFrequency: "monthly", priority: 0.8 },
  { path: "/truck-accident-leads", changeFrequency: "monthly", priority: 0.8 },
  { path: "/motorcycle-accident-leads", changeFrequency: "monthly", priority: 0.8 },
  { path: "/slip-and-fall-leads", changeFrequency: "monthly", priority: 0.8 },
  { path: "/pay-per-lead-for-attorneys", changeFrequency: "monthly", priority: 0.8 },
  { path: "/facebook-ads-vs-google-ads-for-lawyers", changeFrequency: "monthly", priority: 0.8 },
  { path: "/cost-per-signed-case-calculator", changeFrequency: "monthly", priority: 0.8 },
  { path: "/law-firm-digital-marketing", changeFrequency: "monthly", priority: 0.9 },
  { path: "/law-firm-advertising", changeFrequency: "monthly", priority: 0.9 },
  { path: "/google-ads-for-lawyers", changeFrequency: "monthly", priority: 0.8 },
  { path: "/best-personal-injury-lead-generation-companies", changeFrequency: "monthly", priority: 0.8 },
  { path: "/low-ticket-funnel-case-study", changeFrequency: "monthly", priority: 0.7 },
  { path: "/paid-pilot", changeFrequency: "monthly", priority: 0.7 },
  { path: "/lead-pilot", changeFrequency: "monthly", priority: 0.7 },
  { path: "/tracking-and-attribution", changeFrequency: "monthly", priority: 0.6 },
  { path: "/about", changeFrequency: "yearly", priority: 0.5 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.5 },
];

/** BreadcrumbList structured data. `items` are [name, path] pairs, starting after Home. */
export function breadcrumbJsonLd(items: [string, string][]) {
  const all: [string, string][] = [["Home", "/"], ...items];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${SITE_URL}${path === "/" ? "" : path}`,
    })),
  };
}

/** Page-level node (WebPage, ContactPage, CollectionPage...) tied to the WebSite and Organization graph. */
export function webPageJsonLd({ type = "WebPage", path, name, about }: { type?: string; path: string; name: string; about?: string }) {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    publisher: { "@id": `${SITE_URL}/#organization` },
    ...(about ? { about: { "@id": about } } : {}),
    inLanguage: "en-US",
  };
}
