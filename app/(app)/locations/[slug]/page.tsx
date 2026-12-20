import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { SERVICE_AREAS, SERVICE_CITIES } from "@/data/service-areas"

import { getCars } from "@/db/queries/car-repository"
import { getWhatsAppUrl } from "@/config/site"
import { getRentalLocations } from "@/lib/medusa/rental"
import { buildPageMetadata, truncateForMeta } from "@/lib/seo/metadata"
import {
  deliveryZoneCodeFor,
  findLocationPage,
  isIndexable,
  locationHeading,
  type LocationPage,
} from "@/lib/seo/service-areas"
import {
  buildLocationBreadcrumbJsonLd,
  buildLocationServiceJsonLd,
} from "@/lib/seo/structured-data"
import { formatAmountForDisplay } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/json-ld"

import {
  Breadcrumbs,
  Faqs,
  FleetGrid,
  RelatedLinks,
  Section,
} from "../components"

/** El texto es estático, pero la flota y el precio de entrega vienen de Medusa. */
export const revalidate = 3600

interface LocationPageProps {
  params: { slug: string }
}

export function generateStaticParams() {
  return [...SERVICE_AREAS, ...SERVICE_CITIES].map(({ slug }) => ({ slug }))
}

function getPage(slug: string) {
  return findLocationPage(slug, SERVICE_AREAS, SERVICE_CITIES)
}

function introOf(page: LocationPage): string[] {
  return page.type === "area" ? page.area.intro : page.city.intro
}

export async function generateMetadata({
  params,
}: LocationPageProps): Promise<Metadata> {
  const page = getPage(params.slug)
  if (!page) return {}

  const metadata = buildPageMetadata({
    title: locationHeading(page),
    description: truncateForMeta(introOf(page)[0] ?? ""),
    path: `/locations/${params.slug}`,
  })
  // Borrador: visible para que el cliente lo revise, pero fuera de Google.
  // follow sí, para que los enlaces de la página sigan contando.
  return isIndexable(page)
    ? metadata
    : { ...metadata, robots: { index: false, follow: true } }
}

export default async function LocationPageView({ params }: LocationPageProps) {
  const page = getPage(params.slug)
  if (!page) notFound()

  const [cars, { pickup, delivery_zones }] = await Promise.all([
    getCars(),
    getRentalLocations(),
  ])

  const { area } = page
  const placeName = page.type === "area" ? area.shortName : page.city.name
  // Para títulos de sección: "at FLL", "in Miami Beach", "in the Miami area".
  const where =
    page.type === "area"
      ? `in the ${area.shortName} area`
      : page.city.kind === "airport"
        ? `at ${page.city.shortName ?? page.city.name}`
        : `in ${page.city.shortName ?? page.city.name}`
  const messageUsUrl = getWhatsAppUrl(`Hi! I'd like to rent a car in ${placeName}.`)
  const heading = locationHeading(page)
  // El primer párrafo va arriba; el resto, junto a recogida y entrega, para
  // que los coches no queden debajo de un muro de texto.
  const [lead, ...moreIntro] = introOf(page)
  const zoneCode = deliveryZoneCodeFor(page)
  const zone = zoneCode
    ? delivery_zones.find((z) => z.code === zoneCode)
    : undefined
  const pickupAddress = pickup
    ? [pickup.address_1, pickup.city, pickup.province]
        .filter(Boolean)
        .join(", ")
    : null

  // Los aeropuertos primero: MIA encabeza siempre la lista de Miami.
  const areaCities = SERVICE_CITIES.filter(
    (c) => c.areaSlug === area.slug
  ).sort((a, b) => Number(b.kind === "airport") - Number(a.kind === "airport"))
  const nearby =
    page.type === "city"
      ? page.city.nearby
          .map((slug) => SERVICE_CITIES.find((c) => c.slug === slug))
          .filter((c): c is (typeof SERVICE_CITIES)[number] => Boolean(c))
      : []
  const otherAreas = SERVICE_AREAS.filter((a) => a.slug !== area.slug)

  const trail =
    page.type === "area"
      ? [{ name: area.name, slug: area.slug }]
      : [
          { name: area.name, slug: area.slug },
          { name: page.city.name, slug: page.city.slug },
        ]

  return (
    <main
      id="main-content"
      className="mx-auto w-full max-w-7xl px-5 pb-16 pt-6 sm:px-6 lg:pt-8"
    >
      <JsonLd data={buildLocationBreadcrumbJsonLd(trail)} />
      <JsonLd
        data={buildLocationServiceJsonLd({
          name: page.type === "area" ? area.name : page.city.name,
          slug: params.slug,
          placeType:
            page.type === "area"
              ? "AdministrativeArea"
              : page.city.kind === "city"
                ? "City"
                : "Place",
          description: truncateForMeta(lead ?? ""),
        })}
      />

      <Breadcrumbs
        trail={[
          { name: "Home", href: "/" },
          { name: "Locations", href: "/locations" },
          ...trail.map((t, i) => ({
            name: t.name,
            href: i < trail.length - 1 ? `/locations/${t.slug}` : undefined,
          })),
        ]}
      />

      <header className="mt-6 max-w-3xl">
        <h1 className="text-balance font-display text-heading font-semibold sm:text-heading-lg">
          {heading}
        </h1>
        {lead && (
          <p className="mt-5 text-pretty text-body leading-relaxed text-muted-foreground lg:text-subheading lg:leading-relaxed">
            {lead}
          </p>
        )}
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild>
            <Link href="/cars">Browse the fleet</Link>
          </Button>
          {messageUsUrl && (
            <Button asChild variant="outline">
              <a href={messageUsUrl} target="_blank" rel="noopener noreferrer">
                Message us
              </a>
            </Button>
          )}
        </div>
      </header>

      <Section title={`Cars for rent ${where}`}>
        <FleetGrid cars={cars} />
      </Section>

      <Section title={`Renting ${where}`}>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-16">
          <div className="space-y-4">
            {moreIntro.map((paragraph) => (
              <p
                key={paragraph.slice(0, 40)}
                className="text-pretty text-body leading-relaxed text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>
          <dl className="divide-y divide-border border-y border-border">
            <div className="py-5">
              <dt className="text-body font-semibold">Pick up in Miami</dt>
              <dd className="mt-1.5 text-body-sm text-muted-foreground">
                {pickupAddress
                  ? `Collect the car at our location: ${pickupAddress}.`
                  : "Collect the car at our Miami location."}{" "}
                Choose it as your pick-up location when you search the fleet.
              </dd>
            </div>
            <div className="py-5">
              <dt className="text-body font-semibold">
                Delivery to {page.type === "city" ? (page.city.shortName ?? placeName) : placeName}
              </dt>
              <dd className="mt-1.5 text-body-sm text-muted-foreground">
                {zone
                  ? `Delivery in the ${zone.name} zone costs ${formatAmountForDisplay(zone.price, "USD")}. Pick “${zone.name}” as your location when you book and it is added to your total.`
                  : `We can bring the car to your home, hotel or the airport in ${placeName}. Message us with your dates and address and we will confirm it before you book.`}
              </dd>
            </div>
          </dl>
        </div>
      </Section>

      {page.type === "city" && page.city.highlights.length > 0 && (
        <Section title={`Around ${page.city.shortName ?? page.city.name}`}>
          <ul className="grid gap-x-16 sm:grid-cols-2">
            {page.city.highlights.map((h) => (
              <li key={h.title} className="border-t border-border py-5">
                <h3 className="text-body font-semibold">{h.title}</h3>
                <p className="mt-1.5 text-body-sm text-muted-foreground">
                  {h.text}
                </p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {page.type === "area" && (
        <Section title={`Cities we serve in the ${area.name}`}>
          <ul className="grid grid-cols-2 gap-x-8 sm:grid-cols-3 lg:grid-cols-4">
            {areaCities.map((city) => (
              <li key={city.slug} className="border-t border-border">
                <Link
                  href={`/locations/${city.slug}`}
                  className="block py-3 text-body text-muted-foreground transition-colors hover:text-foreground"
                >
                  {city.name}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {page.type === "city" && page.city.faqs.length > 0 && (
        <Section title={`Questions about renting ${where}`}>
          <Faqs faqs={page.city.faqs} />
        </Section>
      )}

      <RelatedLinks
        className="mt-14"
        label={page.type === "area" ? "Other areas" : "Nearby"}
        links={(page.type === "area"
          ? otherAreas
          : nearby
        ).map((l) => ({ href: `/locations/${l.slug}`, name: l.name }))}
      />
    </main>
  )
}
