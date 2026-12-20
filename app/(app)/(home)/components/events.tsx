import Link from "next/link"

import { Button } from "@/components/ui/button"

/**
 * Eventos que el cliente gestiona. Textos sin promesas concretas (horarios,
 * flotas, decoración): solo qué evento y que nos escriban. Lista tipográfica
 * a propósito, sin tarjetas ni iconos.
 */
const EVENTS = [
  { name: "Weddings", text: "Arrive in a car that matches the day." },
  { name: "Birthdays", text: "Make the celebration one to remember." },
  { name: "Miami Grand Prix weekend", text: "Race weekend in Miami, in style." },
  { name: "Art Basel Miami Beach", text: "Get around Miami Art Week in style." },
  { name: "Photo and video shoots", text: "Tell us what you have in mind." },
]

export function Events() {
  return (
    <section aria-labelledby="events-title">
      <div className="mx-auto grid max-w-none gap-10 px-5 sm:max-w-[90%] sm:px-0 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-16 lg:max-w-page">
        <div className="md:self-start">
          <h2
            id="events-title"
            className="text-balance font-display text-heading font-semibold lg:text-heading-lg"
          >
            Events and special occasions
          </h2>
          <p className="mt-3 max-w-md text-pretty text-body text-muted-foreground lg:text-subheading">
            Tell us the date, the place and what you have in mind, and we&apos;ll
            take care of the car.
          </p>
          <Button asChild size="lg" className="mt-6 px-8 text-body">
            <Link href="/contact">Plan your event</Link>
          </Button>
        </div>
        <ul className="border-t border-border">
          {EVENTS.map(({ name, text }) => (
            <li
              key={name}
              className="flex flex-col gap-1 border-b border-border py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 lg:py-6"
            >
              <span className="font-display text-heading-sm font-semibold lg:text-heading">
                {name}
              </span>
              <span className="text-body text-muted-foreground sm:text-right">
                {text}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
