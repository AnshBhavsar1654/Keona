import { Droplet, Gem, Scissors, Sparkles, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { serviceCategories, servicesMeta, type ServiceCategory } from "@/content/site";

const icons: Record<ServiceCategory["icon"], LucideIcon> = {
  sparkles: Sparkles,
  scissors: Scissors,
  droplet: Droplet,
  gem: Gem,
};

/**
 * The treatments. On wide screens each category becomes a column of a service
 * board — icon, name, blurb and a ruled price list — so the width is used
 * rather than left as empty space next to a stacked list.
 */
export function Services() {
  return (
    <section id="services" className="scroll-mt-28">
      <div className="shell py-20 md:py-28">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="max-w-[16ch] text-headline text-espresso">What we do, done properly.</h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 lg:pt-2">
            <Reveal delay={0.1}>
              <p className="max-w-[46ch] text-lede text-stone">{servicesMeta.note}</p>
            </Reveal>
          </div>
        </div>

        <div className="mt-14 grid gap-x-14 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-x-10">
          {serviceCategories.map((category, index) => {
            const Icon = icons[category.icon];
            return (
              <Reveal key={category.id} className="h-full" delay={index * 0.06}>
                <article className="flex h-full flex-col">
                  <div className="flex items-center gap-3">
                    <Icon className="h-4 w-4 shrink-0 text-rose" aria-hidden />
                    <h3 className="font-serif text-title text-espresso">{category.name}</h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-stone">{category.blurb}</p>

                  <ul className="mt-6 border-t border-linen">
                    {category.items.map((item) => (
                      <li
                        key={item.name}
                        className="group flex items-baseline justify-between gap-4 border-b border-linen py-3.5"
                      >
                        <span className="min-w-0">
                          <span className="block text-base text-espresso transition-colors group-hover:text-plum">
                            {item.name}
                          </span>
                          {item.note ? <span className="mt-1 block text-sm text-stone">{item.note}</span> : null}
                        </span>
                        <span className="shrink-0 text-right text-small text-stone">
                          {item.price ?? servicesMeta.priceLabel}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
