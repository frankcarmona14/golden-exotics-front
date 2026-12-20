import Link from "next/link"

import { SERVICE_AREAS, SERVICE_CITIES } from "@/data/service-areas"
import { SectionHeading } from "@/components/section-heading"

/** Ciudades que se enseñan por área; el resto, en la página del área. */
const CITIES_PER_AREA = 5

/**
 * Dónde entregamos: las áreas publicadas, de sur a norte, con sus ciudades
 * principales enlazadas. Enlaza las páginas de /locations desde la home, que
 * es lo que más pesa para el SEO local. Los aeropuertos van los primeros de
 * su área, así MIA encabeza la lista de Miami.
 */
export function DeliveryAreas() {
  const areas = SERVICE_AREAS.filter((a) => a.status === "published").map(
    (area) => {
      const cities = SERVICE_CITIES.filter(
        (c) => c.areaSlug === area.slug && c.status === "published"
      ).sort(
        (a, b) =>
          Number(b.kind === "airport") - Number(a.kind === "airport")
      )
      return {
        area,
        shown: cities.slice(0, CITIES_PER_AREA),
        more: Math.max(0, cities.length - CITIES_PER_AREA),
      }
    }
  )

  if (areas.length === 0) return null

  return (
    <section aria-labelledby="delivery-areas-title">
      <div className="mx-auto max-w-none px-5 sm:max-w-[90%] sm:px-0 lg:max-w-page">
        <SectionHeading
          id="delivery-areas-title"
          title="Where we deliver"
          intro="Pick the car up next to Miami International Airport, or have it delivered to your door anywhere in these areas."
          action={
            <Link
              href="/locations"
              className="text-body-sm font-semibold underline underline-offset-4"
            >
              All locations
            </Link>
          }
        />
        <div className="mt-10 grid gap-x-8 gap-y-10 border-t border-border pt-8 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {areas.map(({ area, shown, more }) => (
            <div key={area.slug}>
              <h3 className="font-display text-subheading font-semibold lg:text-heading-sm">
                <Link
                  href={`/locations/${area.slug}`}
                  className="hover:underline hover:underline-offset-4"
                >
                  {area.name}
                </Link>
              </h3>
              <ul className="mt-4 space-y-2 text-body text-muted-foreground">
                {shown.map((city) => (
                  <li key={city.slug}>
                    <Link
                      href={`/locations/${city.slug}`}
                      className="transition-colors hover:text-foreground"
                    >
                      {city.slug === "miami-international-airport"
                        ? `${city.name} (MIA)`
                        : city.name}
                    </Link>
                  </li>
                ))}
                {more > 0 && (
                  <li>
                    <Link
                      href={`/locations/${area.slug}`}
                      className="text-body-sm font-medium text-foreground underline underline-offset-4"
                    >
                      {more} more
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
