import { MessageCircle, Navigation, Phone } from "lucide-react";
import { booking, business, whatsappUrl } from "@/content/site";

const secondary =
  "inline-flex h-[3.1rem] items-center justify-center gap-2 rounded-full border border-cream/25 px-5 text-sm font-medium text-cream";

/**
 * Persistent booking affordance for small screens. The footer reserves space
 * for it, so it never covers text. When `booking.whatsapp` is set, WhatsApp
 * replaces Directions as the second action.
 */
export function MobileBookingBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-espresso/95 backdrop-blur-md md:hidden">
      <div
        className="shell flex items-center gap-3 py-3"
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      >
        <a
          href={`tel:${booking.phone.tel}`}
          className="flex flex-1 items-center justify-center gap-2 rounded-full bg-cream py-3.5 text-sm font-medium text-espresso"
        >
          <Phone className="h-4 w-4" aria-hidden />
          Call to book
        </a>
        {booking.whatsapp ? (
          <a href={whatsappUrl(booking.whatsapp)} target="_blank" rel="noopener noreferrer" className={secondary}>
            <MessageCircle className="h-4 w-4" aria-hidden />
            WhatsApp
          </a>
        ) : (
          <a href={business.maps.directionsUrl} target="_blank" rel="noopener noreferrer" className={secondary}>
            <Navigation className="h-4 w-4" aria-hidden />
            Directions
          </a>
        )}
      </div>
    </div>
  );
}
