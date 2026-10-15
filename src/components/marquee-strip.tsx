import { business } from "@/content/site";

const phrases = [business.promise, ...business.specialities, business.tagline];

/**
 * A single slow marquee band in the brand plum. Purely typographic; it pauses
 * for reduced-motion visitors and its duplicate track is hidden from
 * assistive tech.
 */
export function MarqueeStrip() {
  const items = [...phrases, ...phrases];

  return (
    <section aria-label="Keona at a glance" className="overflow-hidden bg-plum py-4 text-cream">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((track) => (
          <ul key={track} aria-hidden={track === 1} className="flex shrink-0 items-center">
            {items.map((phrase, index) => (
              <li key={`${track}-${index}`} className="flex items-center">
                <span className="px-6 text-sm text-cream/90">{phrase}</span>
                <span aria-hidden className="h-1 w-1 rounded-full bg-blush/70" />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
