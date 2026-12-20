import { Suspense } from "react"
import Link from "next/link"

import type { SelectCar } from "@/lib/schema-types"
import { Button } from "@/components/ui/button"
import { SectionHeading } from "@/components/section-heading"
import { CarCard } from "@/app/(app)/cars/components/car-card"

const MAX_CARS = 6

/** Estados de Medusa que nunca se enseñan en la home. */
const HIDDEN_STATUSES = ["draft", "proposed", "rejected", "inactive"]

function isFeatured(car: SelectCar): boolean {
  const flag = car.metadata?.featured
  return flag === true || flag === "true"
}

/**
 * Los marcados como destacados en el admin (`metadata.featured`) van primero;
 * si no hay ninguno, los primeros del catálogo. Máximo 6, para no duplicar
 * /cars en la home.
 */
export function pickFeaturedCars(cars: SelectCar[]): SelectCar[] {
  const active = cars.filter(
    (car) => !HIDDEN_STATUSES.includes((car.status ?? "").toLowerCase())
  )
  const featured = active.filter(isFeatured)
  const rest = active.filter((car) => !isFeatured(car))
  return [...featured, ...rest].slice(0, MAX_CARS)
}

/** Flota debajo del hero: foto, precio por día y enlace a la ficha. */
export function FeaturedFleet({ cars }: { cars: SelectCar[] }) {
  if (cars.length === 0) return null

  return (
    <section aria-labelledby="featured-fleet-title">
      <div className="mx-auto max-w-none px-5 sm:max-w-[90%] sm:px-0 2xl:max-w-8xl">
        <SectionHeading
          id="featured-fleet-title"
          title="The fleet"
        />
        <div className="pt-8 lg:pt-10">
          {/* CarCard lee los parámetros de búsqueda de la URL, así que
              necesita Suspense para que la home siga siendo estática. */}
          <Suspense fallback={null}>
            <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {cars.map((car, index) => (
                <li key={car.slug}>
                  <CarCard car={car} priority={index < 3} />
                </li>
              ))}
            </ul>
          </Suspense>
          <div className="mt-10 text-center">
            <Button size="lg" variant="outline" asChild>
              <Link href="/cars">View all cars</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
