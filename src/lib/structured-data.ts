import { business, faqs, galleryItems, galleryMeta, serviceCategories, site } from "@/content/site";

/** Absolute base URL for canonical/OG tags. */
const baseUrl = site.url.replace(/\/$/, "");

/**
 * LocalBusiness structured data (schema.org BeautySalon), built only from
 * verified facts. Prices are omitted: the salon quotes them on enquiry. Ratings are
 * omitted on purpose: Google ignores self-served review markup for local
 * businesses, and the live rating already comes from the Business Profile.
 */
export function structuredData() {
  const { address } = business;
  return {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    "@id": `${baseUrl}/#salon`,
    name: business.name,
    description: business.shortDescription,
    slogan: business.tagline,
    url: baseUrl,
    logo: `${baseUrl}${business.logo.full.src}`,
    // Placeholder stock photos are not the salon's own, so they are not
    // offered to search engines as images of the business.
    ...(galleryMeta.placeholders ? {} : { image: galleryItems.map((item) => `${baseUrl}${item.src}`) }),
    telephone: business.phones.map((phone) => phone.tel),
    sameAs: [business.instagram.url],
    hasMap: business.maps.shareUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${address.line1}, ${address.line2}, ${address.line3}`,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postcode,
      addressCountry: address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    },
    openingHoursSpecification: business.hours.schema.map((row) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: row.dayOfWeek,
      opens: row.opens,
      closes: row.closes,
    })),
    areaServed: { "@type": "City", name: business.address.city },
    knowsAbout: [...business.specialities],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Treatments",
      itemListElement: serviceCategories.map((category) => ({
        "@type": "OfferCatalog",
        name: category.name,
        itemListElement: category.groups.flatMap((group) =>
          group.items.map((item) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: group.items.length > 2 || group.name === category.name ? `${group.name}: ${item}` : item,
            },
          })),
        ),
      })),
    },
  };
}

/** FAQPage structured data, mirroring the FAQ section word for word. */
export function faqStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
