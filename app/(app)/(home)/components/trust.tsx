import Link from "next/link"

import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion"
import { CurrencyDollarIcon } from "@/components/icons/currency-dollar"
import { InfoSquareIcon } from "@/components/icons/info-square"
import { MapPinIcon } from "@/components/icons/map-pin"
import { ShieldCheckIcon } from "@/components/icons/shield-check"

/**
 * Cada frase sale de las páginas legales: terms (precios, depósito, seguro) y
 * driver-requirements (seguro propio o plan de protección opcional). No se
 * promete cobertura que ahí no conste.
 */
const POINTS = [
  {
    icon: CurrencyDollarIcon,
    title: "Clear deposit",
    text: "Each car has its own refundable security deposit, shown on the car's page before you book and released after return, subject to inspection.",
  },
  {
    icon: InfoSquareIcon,
    title: "No hidden charges",
    text: "Taxes and any fees are itemized, and you see the full breakdown before you pay.",
  },
  {
    icon: MapPinIcon,
    title: "Delivery in South Florida",
    text: "Pick up next to Miami International Airport or have the car delivered to you, from Miami Beach to Palm Beach.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Insurance, your choice",
    text: "Bring proof of personal auto insurance that extends to rentals, or add an optional protection plan at checkout. Plan terms are shown at checkout.",
    href: "/driver-requirements#insurance",
    cta: "Insurance details",
  },
]

export function Trust() {
  return (
    <section aria-labelledby="trust-title">
      <div className="mx-auto max-w-none px-5 sm:max-w-[90%] sm:px-0 lg:max-w-page">
        <FadeUp>
          <div className="text-center">
            <p className="mb-3 text-caption font-semibold uppercase tracking-[0.2em] text-subtle">
              Book with confidence
            </p>
            <h2
              id="trust-title"
              className="text-balance text-heading-sm sm:text-heading lg:text-heading-lg"
            >
              Know Exactly What You&apos;ll Pay
            </h2>
          </div>
        </FadeUp>
        <StaggerContainer className="grid gap-5 pt-8 sm:grid-cols-2 lg:gap-6 lg:pt-10">
          {POINTS.map(({ icon: Icon, title, text, href, cta }) => (
            <StaggerItem key={title}>
              <div className="flex h-full gap-4 rounded-card border border-border bg-card p-6 shadow-lift dark:border-transparent dark:shadow-none">
                <Icon
                  aria-hidden
                  className="mt-0.5 size-6 shrink-0 text-accent-text"
                />
                <div>
                  <h3 className="font-display text-subheading font-semibold">
                    {title}
                  </h3>
                  <p className="mt-2 text-pretty text-body-sm text-muted-foreground lg:text-body">
                    {text}
                  </p>
                  {href && (
                    <Link
                      href={href}
                      className="mt-3 inline-block text-body-sm font-semibold underline underline-offset-4"
                    >
                      {cta}
                    </Link>
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
