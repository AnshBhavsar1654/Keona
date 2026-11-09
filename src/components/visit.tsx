import {
  ChatCircleIcon,
  ClockIcon,
  InstagramLogoIcon,
  MapPinIcon,
  NavigationArrowIcon,
  PhoneIcon,
} from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/reveal";
import { booking, business, whatsappUrl } from "@/content/site";
import { buttonPrimary, buttonSecondary, textLink } from "@/lib/ui";

const detailLabel = "caption-3 text-stone";

/** Final call to action: the same booking action as the hero, made concrete. */
export function Visit() {
  const { address } = business;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24">
      <div className="shell section-y grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Reveal>
            <p className="caption-3 text-plum">{booking.primaryLabel}</p>
            <h2 id="contact-heading" className="heading-2 mt-3 max-w-[16ch] text-espresso">
              Come and see us in Randesan.
            </h2>
            <p className="body-7 mt-6 max-w-[42ch] text-stone">
              Book with a quick call or a message on Instagram, whichever is easier for you.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={`tel:${booking.phone.tel}`} className={buttonPrimary}>
                <PhoneIcon className="h-4 w-4" aria-hidden />
                Call {booking.phone.label}
              </a>
              {booking.whatsapp ? (
                <a
                  href={whatsappUrl(booking.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonSecondary}
                >
                  <ChatCircleIcon className="h-4 w-4" aria-hidden />
                  WhatsApp
                </a>
              ) : null}
              <a href={business.instagram.url} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                <InstagramLogoIcon className="h-4 w-4" aria-hidden />
                Message on Instagram
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="mt-12 flex flex-col gap-8">
              <li className="flex gap-4">
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-rose" aria-hidden />
                <div>
                  <h3 className={detailLabel}>The studio</h3>
                  <address className="body-3 mt-2 not-italic text-espresso">
                    {address.line1}
                    <br />
                    {address.line2}
                    <br />
                    {address.line3}, {address.city}, {address.region} {address.postcode}
                  </address>
                  <a
                    href={business.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${textLink} mt-3`}
                  >
                    <NavigationArrowIcon className="h-4 w-4" aria-hidden />
                    Get directions on Google Maps
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </li>

              <li className="flex gap-4">
                <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-rose" aria-hidden />
                <div>
                  <h3 className={detailLabel}>Call or message</h3>
                  <div className="body-3 mt-2 flex flex-col gap-1 text-espresso">
                    {business.phones.map((phone) => (
                      <a
                        key={phone.tel}
                        href={`tel:${phone.tel}`}
                        className="w-fit transition-colors duration-300 hover:text-plum"
                      >
                        {phone.label}
                      </a>
                    ))}
                    <a
                      href={business.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-fit transition-colors duration-300 hover:text-plum"
                    >
                      {business.instagram.handle}
                    </a>
                  </div>
                </div>
              </li>

              <li className="flex gap-4">
                <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-rose" aria-hidden />
                <div>
                  <h3 className={detailLabel}>Opening hours</h3>
                  <dl className="body-3 mt-2 text-espresso">
                    {business.hours.days.map((row) => (
                      <div key={row.days} className="flex flex-wrap gap-x-4">
                        <dt>{row.days}</dt>
                        <dd className="text-stone">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="body-6 mt-2 max-w-[36ch] text-stone">{business.hours.note}</p>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.12}>
          <div className="h-full overflow-hidden rounded-3xl border border-linen bg-sand">
            <iframe
              title={`Map showing the location of ${business.name}, Randesan, Gandhinagar`}
              src={business.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-96 w-full lg:h-full lg:min-h-[32rem]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
