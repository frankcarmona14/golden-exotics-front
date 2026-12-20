import Link from "next/link"

import type { SelectCar } from "@/lib/schema-types"
import { formatAmountForDisplay } from "@/lib/utils"
import { Button } from "@/components/ui/button"

/**
 * Cierre de la home: texto y botón, con el precio "desde" real de la flota.
 * Sin foto: repetía un coche que ya sale en la flota y no aportaba nada.
 */
export function CallToAction({ cars }: { cars: SelectCar[] }) {
  const prices = cars.map((c) => Number(c.pricePerDay)).filter((n) => n > 0)
  const from = prices.length ? Math.min(...prices) : null
  const currency = cars[0]?.currency ?? "usd"

  return (
    <section aria-labelledby="cta-title">
      <div className="mx-auto max-w-none px-5 sm:max-w-[90%] sm:px-0 lg:max-w-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2
              id="cta-title"
              className="max-w-2xl text-balance font-display text-heading font-semibold lg:text-heading-lg"
            >
              See what&apos;s available for your dates
            </h2>
            <p className="mt-3 text-body text-muted-foreground lg:text-subheading">
              {from !== null &&
                `Cars from ${formatAmountForDisplay(from, currency)} a day. `}
              Pickup next to MIA or delivery to your door.
            </p>
          </div>
          <Button size="lg" className="shrink-0 px-10 text-body" asChild>
            <Link href="/cars">Check availability</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
