import { ChatCircleIcon, NavigationArrowIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import { booking, business, whatsappUrl } from "@/content/site";

const action =
  "button-sm inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-3 py-2 transition-[background-color,transform] duration-300 active:scale-[0.98]";
const secondary = `${action} border border-cream/25 text-cream hover:bg-cream/10`;

/**
 * Persistent booking affordance for small screens. The footer reserves space
 * for it, so it never covers text. When `booking.whatsapp` is set, WhatsApp
 * replaces Directions as the second action.
 */
export function MobileBookingBar() {
  return (
    <div className="dark-surface fixed inset-x-0 bottom-0 z-40 bg-espresso/95 backdrop-blur-md md:hidden">
      <div className="shell flex items-center gap-3 pt-3" style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}>
        <a href={`tel:${booking.phone.tel}`} className={`${action} flex-1 bg-cream text-espresso hover:bg-brass-light`}>
          <PhoneIcon className="h-4 w-4" aria-hidden />
          Call to book
        </a>
        {booking.whatsapp ? (
          <a href={whatsappUrl(booking.whatsapp)} target="_blank" rel="noopener noreferrer" className={secondary}>
            <ChatCircleIcon className="h-4 w-4" aria-hidden />
            WhatsApp
          </a>
        ) : (
          <a href={business.maps.directionsUrl} target="_blank" rel="noopener noreferrer" className={secondary}>
            <NavigationArrowIcon className="h-4 w-4" aria-hidden />
            Directions
          </a>
        )}
      </div>
    </div>
  );
}
