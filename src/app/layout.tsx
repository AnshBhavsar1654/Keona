import type { Metadata, Viewport } from "next";
import { fontVariables } from "@/lib/fonts";
import { faqStructuredData, structuredData } from "@/lib/structured-data";
import { brandColors } from "@/lib/ui";
import { business, site } from "@/content/site";
import "./globals.css";

const baseUrl = site.url.replace(/\/$/, "");
const title = "Keona Beauty Salon — Hair, Skin, Nails & Bridal in Gandhinagar";
const description = `${business.name} is a hair, skin, nails and bridal studio in Randesan, Gandhinagar, open daily 10:30 am to 7 pm. ${business.tagline} Book on ${business.phones[0].label}.`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: title,
    template: "%s · Keona Beauty Salon",
  },
  description,
  keywords: [
    "beauty salon Gandhinagar",
    "nail extensions Gandhinagar",
    "nail art Randesan",
    "hair salon Gandhinagar",
    "facial Gandhinagar",
    "bridal Gandhinagar",
    "beauty parlour Randesan",
    "Keona Beauty Salon",
  ],
  applicationName: business.name,
  authors: [{ name: business.name }],
  creator: business.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: baseUrl,
    siteName: business.name,
    title,
    description,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "beauty",
};

export const viewport: Viewport = {
  themeColor: brandColors.paper,
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={fontVariables}>
      <body className="antialiased">
        <noscript>
          {/* Keep reveal-animated content visible if JavaScript never runs. */}
          <style>{`[data-reveal],[data-word]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        {children}
        <script
          type="application/ld+json"
          // Structured data is generated from verified content only.
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData()).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqStructuredData()).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
