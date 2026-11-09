import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeftIcon, PhoneIcon } from "@phosphor-icons/react/ssr";
import { Wordmark } from "@/components/wordmark";
import { booking, business } from "@/content/site";
import { buttonPrimary, buttonSecondary } from "@/lib/ui";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <header className="shell flex h-20 items-center">
        <Link href="/" aria-label={`${business.name}, home`} className="rounded-lg">
          <Wordmark alt="" size="sm" />
        </Link>
      </header>

      <main className="shell flex flex-1 flex-col justify-center pb-24">
        <p className="caption-3 text-plum">Error 404</p>
        <h1 className="heading-1 text-hero-gradient mt-4 max-w-[680px] pb-1">
          This page has
          <br />
          slipped out of the chair.
        </h1>
        <p className="body-7 mt-6 max-w-[680px] text-stone">
          The link may be old or mistyped. Head back to the studio&rsquo;s page, or call to book straight away.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className={buttonPrimary}>
            <ArrowLeftIcon className="h-4 w-4" aria-hidden />
            Back to the studio
          </Link>
          <a href={`tel:${booking.phone.tel}`} className={buttonSecondary}>
            <PhoneIcon className="h-4 w-4" aria-hidden />
            Call {booking.phone.label}
          </a>
        </div>
      </main>
    </div>
  );
}
