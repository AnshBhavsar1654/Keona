"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { GiftIcon, InstagramLogoIcon, PhoneIcon, TagIcon } from "@phosphor-icons/react";
import { Reveal } from "@/components/reveal";
import { booking, business, combos, serviceCategories, servicesMeta, type MenuGroup } from "@/content/site";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";
import { cn } from "@/lib/utils";

/** One group of treatments: name, optional note, then a ruled list. */
function GroupCard({ group }: { group: MenuGroup }) {
  return (
    <article className="h-full rounded-3xl border border-linen bg-cream p-6">
      <h4 className="heading-6 text-espresso">{group.name}</h4>
      {group.note ? <p className="caption-2 mt-1 text-stone">{group.note}</p> : null}
      <ul className="mt-4">
        {group.items.map((item) => (
          <li key={item} className="body-3 border-b border-linen py-3 text-espresso last:border-b-0">
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

/**
 * The full service menu from the salon's price list, one tab per speciality.
 * By the owner's choice no prices are shown: every treatment is quoted on
 * enquiry, so the section ends in a call or message. Inactive panels stay in
 * the markup (hidden), so every treatment is still indexed.
 */
export function Menu() {
  const [active, setActive] = useState(serviceCategories[0]?.id);
  const [changed, setChanged] = useState(false);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (index: number) => {
    const category = serviceCategories[index];
    if (!category) return;
    setActive(category.id);
    setChanged(true);
    tabRefs.current[index]?.focus();
  };

  // Roving focus across the tabs, per the WAI-ARIA tabs pattern.
  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = serviceCategories.length - 1;
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % (last + 1)
        : event.key === "ArrowLeft"
          ? (index - 1 + last + 1) % (last + 1)
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    select(next);
  };

  return (
    <section id="menu" aria-labelledby="menu-heading" className="scroll-mt-24 bg-sand">
      <div className="shell section-y">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="caption-3 text-plum">Menu</p>
              <h2 id="menu-heading" className="heading-2 mt-3 max-w-[16ch] text-espresso">
                Everything we do, in one place.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="caption-1 inline-flex items-center gap-2 rounded-full border border-linen bg-cream px-3 py-1 text-plum">
                <TagIcon className="h-4 w-4" aria-hidden />
                {servicesMeta.priceLabel}
              </p>
              <p className="body-7 mt-4 max-w-[46ch] text-stone">{servicesMeta.menuNote}</p>
            </Reveal>
          </div>
        </div>

        <div role="tablist" aria-label="Menu by speciality" className="mt-10 flex flex-wrap gap-2 lg:mt-14">
          {serviceCategories.map((category, index) => {
            const selected = category.id === active;
            return (
              <button
                key={category.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`menu-tab-${category.id}`}
                aria-selected={selected}
                aria-controls={`menu-panel-${category.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => select(index)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={cn(
                  "title-4 min-h-11 rounded-full border px-4 py-2 transition-colors duration-300",
                  selected
                    ? "border-espresso bg-espresso text-cream"
                    : "border-stone/25 text-stone hover:border-espresso hover:text-espresso",
                )}
              >
                {category.name}
              </button>
            );
          })}
        </div>

        {serviceCategories.map((category) => {
          const selected = category.id === active;
          return (
            <div
              key={category.id}
              role="tabpanel"
              id={`menu-panel-${category.id}`}
              aria-labelledby={`menu-tab-${category.id}`}
              hidden={!selected}
              tabIndex={0}
              className="mt-8 rounded-3xl outline-none"
            >
              <h3 className="sr-only">{category.name}</h3>
              {selected ? (
                <motion.ul
                  key={category.id}
                  initial={changed ? { opacity: 0, y: 8 } : false}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="grid gap-4 md:grid-cols-2 lg:grid-cols-3"
                >
                  {category.groups.map((group) => (
                    <li key={group.id}>
                      <GroupCard group={group} />
                    </li>
                  ))}
                </motion.ul>
              ) : (
                <ul>
                  {category.groups.map((group) => (
                    <li key={group.id}>
                      <GroupCard group={group} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}

        <h3 className="title-2 mt-14 text-espresso">Keona combos</h3>
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {combos.map((combo, index) => (
            <li key={combo.name}>
              <Reveal className="h-full" delay={index * 0.06}>
                <article className="flex h-full flex-col rounded-3xl border border-linen bg-cream p-6">
                  <p className="caption-3 text-plum">{combo.name}</p>
                  <p className="title-2 mt-2 text-espresso">{combo.includes}</p>
                  <div className="mt-auto pt-6">
                    <p className="caption-1 inline-flex items-center gap-2 rounded-lg bg-blush/40 px-3 py-1 text-plum">
                      <GiftIcon className="h-4 w-4" aria-hidden />
                      {combo.extra}
                    </p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <Reveal>
          <div className="mt-10 flex flex-col gap-6 rounded-3xl border border-linen bg-cream p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <p className="heading-6 text-espresso">Ask for a price</p>
              <p className="body-6 mt-2 max-w-[48ch] text-stone">
                Tell the studio what you would like and it will quote for your hair, nails or skin.
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
              <a href={`tel:${booking.phone.tel}`} className={buttonPrimary}>
                <PhoneIcon className="h-4 w-4" aria-hidden />
                Call {booking.phone.label}
              </a>
              <a href={business.instagram.url} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
                <InstagramLogoIcon className="h-4 w-4" aria-hidden />
                Message on Instagram
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
