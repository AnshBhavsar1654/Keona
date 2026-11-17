import { DiamondIcon, DropIcon, ScissorsIcon, SparkleIcon } from "@phosphor-icons/react/ssr";
import type { Icon } from "@phosphor-icons/react";
import { Reveal } from "@/components/reveal";
import { serviceCategories, servicesMeta, type ServiceCategory } from "@/content/site";
import { textLink } from "@/lib/ui";

const categoryIcons: Record<ServiceCategory["icon"], Icon> = {
  sparkles: SparkleIcon,
  scissors: ScissorsIcon,
  droplet: DropIcon,
  gem: DiamondIcon,
};

/**
 * The treatments at a glance: one card per speciality, each with its icon,
 * name, blurb and the groups on the menu. Every treatment is in the full menu
 * below; prices are given on enquiry.
 */
export function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="scroll-mt-24">
      <div className="shell section-y">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Reveal>
              <p className="caption-3 text-plum">Services</p>
              <h2 id="services-heading" className="heading-2 mt-3 max-w-[16ch] text-espresso">
                Four specialities, one studio.
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <Reveal delay={0.1}>
              <p className="body-7 max-w-[46ch] text-stone">{servicesMeta.note}</p>
            </Reveal>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {serviceCategories.map((category, index) => {
            const CategoryIcon = categoryIcons[category.icon];
            return (
              <li key={category.id}>
                <Reveal className="h-full" delay={index * 0.06}>
                  {/* Card radius 24px, padding 24px: no nested radius needed (gap ≥ radius). */}
                  <article className="flex h-full flex-col rounded-3xl border border-linen bg-cream p-6">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-blush/50 text-plum">
                      <CategoryIcon className="h-5 w-5" aria-hidden />
                    </span>
                    <h3 className="heading-6 mt-6 text-espresso">{category.name}</h3>
                    <p className="body-6 mt-2 text-stone">{category.blurb}</p>

                    <ul className="mt-6 border-t border-linen">
                      {category.groups.map((group) => (
                        <li key={group.id} className="flex items-baseline justify-between gap-4 border-b border-linen py-3">
                          <span className="body-2 min-w-0 text-espresso">{group.name}</span>
                          {group.items.length > 2 ? (
                            <span className="caption-5 shrink-0 text-right tabular-nums text-stone">
                              {group.items.length} options
                            </span>
                          ) : null}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-8">
          <a href="#menu" className={textLink}>
            See every treatment on the full menu
          </a>
        </p>
      </div>
    </section>
  );
}
