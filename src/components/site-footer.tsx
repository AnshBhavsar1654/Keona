import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { Wordmark } from "@/components/wordmark";
import { business, nav } from "@/content/site";

const year = new Date().getFullYear();
const columnLabel = "font-sans text-small font-medium text-blush/90";

export function SiteFooter() {
  return (
    <footer className="bg-espresso pb-[calc(5rem+env(safe-area-inset-bottom))] text-cream md:pb-0">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Identity */}
          <div className="lg:col-span-4">
            <Wordmark variant="stacked" tone="cream" size="lg" />
            <p className="mt-6 max-w-[30ch] text-base leading-relaxed text-cream/80">
              {business.tagline} A hair, skin, nails and bridal studio in Randesan, Gandhinagar.
            </p>
            <a
              href={business.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm text-blush transition-colors hover:text-cream"
            >
              <InstagramIcon className="h-4 w-4" />
              {business.instagram.handle}
            </a>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
            <h2 className={columnLabel}>Explore</h2>
            <ul className="mt-5 space-y-3 text-base">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-cream/75 transition-colors hover:text-cream">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <Link href="/credits" className="text-cream/75 transition-colors hover:text-cream">
                  Image credits
                </Link>
              </li>
            </ul>
          </nav>

          {/* Visit */}
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className={columnLabel}>Visit</h2>
            <address className="mt-5 space-y-4 text-base not-italic text-cream/80">
              <p className="flex gap-3">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-blush" aria-hidden />
                <a
                  href={business.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-cream"
                >
                  {business.address.line1}, {business.address.line2}, {business.address.line3},{" "}
                  {business.address.city}, {business.address.region} {business.address.postcode}
                </a>
              </p>
              <p className="flex flex-col gap-1 pl-7">
                {business.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-cream"
                  >
                    <Phone className="h-4 w-4 text-blush" aria-hidden />
                    {phone.label}
                  </a>
                ))}
              </p>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 text-small text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>{business.hours.summary}.</p>
        </div>
      </div>
    </footer>
  );
}
