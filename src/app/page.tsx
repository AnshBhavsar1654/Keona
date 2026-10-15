import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { MarqueeStrip } from "@/components/marquee-strip";
import { Services } from "@/components/services";
import { Gallery } from "@/components/gallery";
import { About } from "@/components/about";
import { Reviews } from "@/components/reviews";
import { Visit } from "@/components/visit";
import { SiteFooter } from "@/components/site-footer";
import { MobileBookingBar } from "@/components/mobile-booking-bar";

export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-sm focus:text-cream"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <Hero />
        <MarqueeStrip />
        <Services />
        <Gallery />
        <About />
        <Reviews />
        <Visit />
      </main>

      <SiteFooter />
      <MobileBookingBar />
    </>
  );
}
