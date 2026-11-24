import { SiteHeader } from "@/components/site-header";
import { Hero } from "@/components/hero";
import { Services } from "@/components/services";
import { Menu } from "@/components/menu";
import { About } from "@/components/about";
import { SalonTour } from "@/components/salon-tour";
import { Gallery } from "@/components/gallery";
import { Reviews } from "@/components/reviews";
import { HowItWorks } from "@/components/how-it-works";
import { Faq } from "@/components/faq";
import { Visit } from "@/components/visit";
import { SiteFooter } from "@/components/site-footer";
import { MobileBookingBar } from "@/components/mobile-booking-bar";

/**
 * One page, one action: book an appointment. Hero (offer + proof) →
 * services (what you get) → full menu, prices on request → tagline moment → the work → proof → how
 * booking works → objections (FAQ) → the same booking action, made concrete.
 */
export default function HomePage() {
  return (
    <>
      <a
        href="#main"
        className="button-sm sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-espresso focus:px-3 focus:py-2 focus:text-cream"
      >
        Skip to content
      </a>

      <SiteHeader />

      <main id="main">
        <Hero />
        <Services />
        <Menu />
        <About />
        <SalonTour />
        <Gallery />
        <Reviews />
        <HowItWorks />
        <Faq />
        <Visit />
      </main>

      <SiteFooter />
      <MobileBookingBar />
    </>
  );
}
