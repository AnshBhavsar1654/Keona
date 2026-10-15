import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/icons/instagram-icon";
import { Reveal } from "@/components/reveal";
import { booking, business, whatsappUrl } from "@/content/site";

const detailLabel = "font-sans text-small font-medium text-stone";

export function Visit() {
  const { address } = business;

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-28">
      <div className="shell grid gap-12 py-20 md:py-28 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <Reveal>
            <h2 id="contact-heading" className="max-w-[16ch] text-headline text-espresso">
              Come and see us in Randesan.
            </h2>
            <p className="mt-6 max-w-[42ch] text-lede text-stone">
              Book with a quick call or a message on Instagram — whichever is easier for you.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={`tel:${booking.phone.tel}`}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-espresso px-6 py-3.5 text-sm font-medium text-cream transition-colors duration-300 hover:bg-plum"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Call {booking.phone.label}
              </a>
              {booking.whatsapp ? (
                <a
                  href={whatsappUrl(booking.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full border border-stone/30 px-6 py-3.5 text-sm font-medium text-espresso transition-colors duration-300 hover:border-espresso hover:bg-espresso/5"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden />
                  WhatsApp
                </a>
              ) : null}
              <a
                href={business.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-stone/30 px-6 py-3.5 text-sm font-medium text-espresso transition-colors duration-300 hover:border-espresso hover:bg-espresso/5"
              >
                <InstagramIcon className="h-4 w-4" />
                Message on Instagram
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <ul className="mt-12 space-y-8">
              <li className="flex gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-rose" aria-hidden />
                <div>
                  <h3 className={detailLabel}>The studio</h3>
                  <address className="mt-2 text-base not-italic leading-relaxed text-espresso">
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
                    className="mt-3 inline-flex items-center gap-2 text-small font-medium text-plum underline decoration-plum/30 underline-offset-4 transition-colors hover:decoration-plum"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden />
                    Get directions on Google Maps
                  </a>
                </div>
              </li>

              <li className="flex gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-rose" aria-hidden />
                <div>
                  <h3 className={detailLabel}>Call or message</h3>
                  <div className="mt-2 flex flex-col gap-1 text-base text-espresso">
                    {business.phones.map((phone) => (
                      <a key={phone.tel} href={`tel:${phone.tel}`} className="transition-colors hover:text-plum">
                        {phone.label}
                      </a>
                    ))}
                    <a
                      href={business.instagram.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-plum"
                    >
                      {business.instagram.handle}
                    </a>
                  </div>
                </div>
              </li>

              <li className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-rose" aria-hidden />
                <div>
                  <h3 className={detailLabel}>Opening hours</h3>
                  <dl className="mt-2 text-base text-espresso">
                    {business.hours.days.map((row) => (
                      <div key={row.days} className="flex flex-wrap gap-x-4">
                        <dt>{row.days}</dt>
                        <dd className="text-stone">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-stone">{business.hours.note}</p>
                </div>
              </li>
            </ul>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.12}>
          <div className="h-full overflow-hidden rounded-[1.5rem] bg-sand">
            <iframe
              title={`Map showing the location of ${business.name}, Randesan, Gandhinagar`}
              src={business.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[22rem] w-full lg:h-full lg:min-h-[32rem]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
