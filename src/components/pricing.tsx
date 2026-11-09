import { GiftIcon, PhoneIcon, TagIcon } from "@phosphor-icons/react/ssr";
import { Reveal } from "@/components/reveal";
import { booking, formatRupees, pricing, type PriceGroup, type PriceLine } from "@/content/site";
import { textLink } from "@/lib/ui";

/** One ruled line: name (and detail) on the left, price on the right. */
function Line({ line }: { line: PriceLine }) {
  return (
    <li className="flex items-baseline justify-between gap-4 border-b border-linen py-3 last:border-b-0">
      <span className="min-w-0">
        <span className="body-3 block text-espresso">{line.name}</span>
        {line.detail ? <span className="caption-5 mt-0.5 block text-stone">{line.detail}</span> : null}
      </span>
      <span className="body-5 shrink-0 tabular-nums text-espresso">
        {line.price === null ? (
          "Complimentary"
        ) : (
          <>
            {line.from ? <span className="caption-5 mr-1 text-stone">From</span> : null}
            {formatRupees(line.price)}
          </>
        )}
      </span>
    </li>
  );
}

/** Package card: line items, then the total (struck through) and offer price. */
function PackageCard({ group }: { group: PriceGroup }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-linen bg-cream p-6">
      <h3 className="heading-6 text-espresso">{group.name}</h3>
      {group.note ? <p className="caption-2 mt-1 text-stone">{group.note}</p> : null}

      <ul className="mt-4">
        {group.items.map((line, index) => (
          <Line key={`${line.name}-${index}`} line={line} />
        ))}
      </ul>

      <div className="mt-auto pt-6">
        {group.complimentary?.length ? (
          <p className="caption-1 mb-4 inline-flex items-center gap-2 rounded-lg bg-blush/40 px-3 py-1 text-plum">
            <GiftIcon className="h-4 w-4" aria-hidden />
            {group.complimentary.join(", ")} complimentary
          </p>
        ) : null}

        {/* Card radius 24px, padding 16px inside a 24px gap: 24 − 24 = 0, so
            the inner panel takes its own Tailwind radius. */}
        <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 rounded-2xl bg-paper p-4">
          {group.offerPrice ? (
            <>
              <span className="flex flex-col">
                <span className="caption-3 text-plum">Offer price</span>
                <span className="heading-5 tabular-nums text-espresso">{formatRupees(group.offerPrice)}</span>
              </span>
              {group.total ? (
                <span className="caption-2 text-stone">
                  <span className="sr-only">Regular total </span>
                  <s className="tabular-nums">{formatRupees(group.total)}</s>
                </span>
              ) : null}
            </>
          ) : group.totals ? (
            group.totals.map((total) => (
              <span key={total.label} className="flex flex-col">
                <span className="caption-3 text-stone">{total.label}</span>
                <span className="heading-6 tabular-nums text-espresso">{formatRupees(total.price)}</span>
              </span>
            ))
          ) : group.total ? (
            <span className="flex flex-col">
              <span className="caption-3 text-stone">Total</span>
              <span className="heading-5 tabular-nums text-espresso">{formatRupees(group.total)}</span>
            </span>
          ) : null}
        </div>
      </div>
    </article>
  );
}

/** À la carte menu card: just the ruled list. */
function MenuCard({ group }: { group: PriceGroup }) {
  return (
    <article className="h-full rounded-3xl border border-linen bg-cream p-6">
      <h3 className="heading-6 text-espresso">{group.name}</h3>
      {group.note ? <p className="caption-2 mt-1 text-stone">{group.note}</p> : null}
      <ul className="mt-4">
        {group.items.map((line) => (
          <Line key={line.name} line={line} />
        ))}
      </ul>
    </article>
  );
}

export function Pricing() {
  return (
    <section id="prices" aria-labelledby="prices-heading" className="scroll-mt-24 bg-sand">
      <div className="shell section-y">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="caption-3 text-plum">Prices</p>
              <h2 id="prices-heading" className="heading-2 mt-3 max-w-[16ch] text-espresso">
                Know the price before you book.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="caption-1 inline-flex items-center gap-2 rounded-full border border-linen bg-cream px-3 py-1 text-plum">
                <TagIcon className="h-4 w-4" aria-hidden />
                {pricing.label}, as of {pricing.asOf}
              </p>
              <p className="body-7 mt-4 max-w-[46ch] text-stone">{pricing.note}</p>
            </Reveal>
          </div>
        </div>

        <h3 className="title-2 mt-12 text-espresso lg:mt-16">Packages</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pricing.packages.map((group, index) => (
            <li key={group.id}>
              <Reveal className="h-full" delay={(index % 3) * 0.06}>
                <PackageCard group={group} />
              </Reveal>
            </li>
          ))}
        </ul>

        <h3 className="title-2 mt-12 text-espresso">Hair colour and treatments</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {pricing.menus.map((group, index) => (
            <li key={group.id}>
              <Reveal className="h-full" delay={(index % 3) * 0.06}>
                <MenuCard group={group} />
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="caption-2 text-stone">
            <span className="sr-only">Abbreviations: </span>
            {pricing.key}
          </p>
          <a href={`tel:${booking.phone.tel}`} className={textLink}>
            <PhoneIcon className="h-4 w-4" aria-hidden />
            Call {booking.phone.label} to book
          </a>
        </div>
      </div>
    </section>
  );
}
