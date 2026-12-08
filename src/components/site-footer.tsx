import Link from "next/link";
import { InstagramLogoIcon, MapPinIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import { Wordmark } from "@/components/wordmark";
import { business, nav } from "@/content/site";

const year = new Date().getFullYear();
const columnLabel = "caption-3 text-brass-light";
const footerLink = "w-fit text-cream/75 transition-colors duration-300 hover:text-cream";

export function SiteFooter() {
  return (
    <footer className="dark-surface relative overflow-hidden bg-espresso pb-[calc(5rem+env(safe-area-inset-bottom))] text-cream md:pb-0">
      <div aria-hidden className="keona-ribbed-edge absolute inset-x-0 top-0 h-10 opacity-25" />
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Identity */}
          <div className="lg:col-span-4">
            <Wordmark variant="stacked" tone="cream" size="lg" />
            <p className="body-3 mt-6 max-w-[30ch] text-cream/80">{business.tagline}</p>
            <a
              href={business.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="body-5 mt-6 inline-flex items-center gap-2 text-brass-light transition-colors duration-300 hover:text-cream"
            >
              <InstagramLogoIcon className="h-4 w-4" aria-hidden />
              {business.instagram.handle}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>

          {/* Explore */}
          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
            <h2 className={columnLabel}>Explore</h2>
            <ul className="body-3 mt-4 flex flex-col gap-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={footerLink}>
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" className={footerLink}>Book or visit</a>
              </li>
              <li>
                <Link href="/credits" className={footerLink}>
                  Image credits
                </Link>
              </li>
            </ul>
          </nav>

          {/* Visit */}
          <div className="lg:col-span-4 lg:col-start-9">
            <h2 className={columnLabel}>Visit</h2>
            <address className="body-3 mt-4 flex flex-col gap-4 not-italic text-cream/80">
              <p className="flex gap-3">
                <MapPinIcon className="mt-1 h-4 w-4 shrink-0 text-brass-light" aria-hidden />
                <a
                  href={business.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-300 hover:text-cream"
                >
                  {business.address.line1}, {business.address.line2}, {business.address.line3},{" "}
                  {business.address.city}, {business.address.region} {business.address.postcode}
                </a>
              </p>
              <span className="flex flex-col gap-1">
                {business.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    href={`tel:${phone.tel}`}
                    className="inline-flex w-fit items-center gap-3 transition-colors duration-300 hover:text-cream"
                  >
                    <PhoneIcon className="h-4 w-4 text-brass-light" aria-hidden />
                    {phone.label}
                  </a>
                ))}
              </span>
            </address>
          </div>
        </div>

        <div className="caption-2 mt-16 flex flex-col gap-4 border-t border-cream/10 pt-8 text-cream/70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {business.name}. All rights reserved.
          </p>
          <p>{business.hours.summary}.</p>
        </div>
      </div>
    </footer>
  );
}
