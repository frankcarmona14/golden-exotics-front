import { Suspense } from "react"
import Link from "next/link"

import type { SelectCar } from "@/lib/schema-types"
import { cn } from "@/lib/utils"

import { CarCard } from "../cars/components/car-card"

/**
 * Una línea de enlaces a páginas relacionadas (ciudades vecinas u otras
 * áreas). Texto, no botones: enlaza para el SEO sin parecer una granja de
 * enlaces. Áreas y marcas ya están en el menú y en el pie.
 */
export function RelatedLinks({
  label,
  links,
  className,
}: {
  label: string
  links: { href: string; name: string }[]
  className?: string
}) {
  if (links.length === 0) return null
  return (
    <nav
      aria-label={label}
      className={cn("border-t border-border pt-6 text-body", className)}
    >
      <span className="font-semibold">{label}:</span>{" "}
      <ul className="inline">
        {links.map((link, i) => (
          <li key={link.href} className="inline">
            {i > 0 && (
              <span aria-hidden className="text-muted-foreground">
                {" · "}
              </span>
            )}
            <Link
              href={link.href}
              className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Migas visibles; las de JSON-LD van aparte. */
export function Breadcrumbs({
  trail,
}: {
  trail: { name: string; href?: string }[]
}) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-1.5 text-body-sm text-neutral-500 dark:text-neutral-400">
        {trail.map((crumb, i) => (
          <li key={crumb.name} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {crumb.href ? (
              <Link
                href={crumb.href}
                className="hover:text-neutral-900 dark:hover:text-neutral-100"
              >
                {crumb.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-neutral-900 dark:text-neutral-100">
                {crumb.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function Section({
  title,
  children,
  className,
}: {
  title: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section className={cn("mt-14 lg:mt-20", className)}>
      <h2 className="text-balance font-display text-heading-sm font-semibold lg:text-heading">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export function FleetGrid({ cars }: { cars: SelectCar[] }) {
  if (cars.length === 0) {
    return (
      <p className="text-body text-neutral-500 dark:text-neutral-400">
        No cars are listed right now.{" "}
        <Link href="/cars" className="underline underline-offset-4">
          See the full fleet
        </Link>
        .
      </p>
    )
  }
  return (
    // CarCard lee las fechas de la URL (useSearchParams): necesita Suspense.
    <Suspense>
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {cars.map((car, index) => (
          <CarCard key={car.id} car={car} priority={index < 3} />
        ))}
      </div>
    </Suspense>
  )
}

export function Faqs({ faqs }: { faqs: { question: string; answer: string }[] }) {
  return (
    <div className="divide-y divide-neutral-200 rounded-card border border-neutral-200 dark:divide-neutral-800 dark:border-neutral-800">
      {faqs.map((faq) => (
        <details key={faq.question} className="group px-5 py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-body font-medium [&::-webkit-details-marker]:hidden">
            {faq.question}
            <span
              aria-hidden
              className="text-neutral-400 transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-2 text-body text-neutral-600 dark:text-neutral-400">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  )
}
