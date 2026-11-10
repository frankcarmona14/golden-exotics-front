import { Suspense } from "react"
import Link from "next/link"

import type { CarDetails } from "@/lib/car-details"
import { parseVideoUrl } from "@/lib/car-details"
import type { CarTerms } from "@/lib/medusa/store"
import type { PerkInfo } from "@/lib/perks"
import type { SelectCar } from "@/lib/schema-types"
import { formatAmountForDisplay } from "@/lib/utils"
import { CheckIcon } from "@/components/icons/check"
import { XIcon } from "@/components/icons/x"

import { CarCard } from "../../components/car-card"

/** Título de sección, igual que "What this car offers". */
function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-semibold lg:text-xl">{children}</h2>
}

/** Specs de rendimiento: solo las que tienen dato. Sin ninguna, no hay bloque. */
export function SpecsBlock({ details }: { details: CarDetails }) {
  const specs = [
    { label: "Engine", value: details.engine },
    {
      label: "Power",
      value: details.horsepower ? `${details.horsepower} hp` : null,
    },
    {
      label: "0-60 mph",
      value: details.zeroToSixty ? `${details.zeroToSixty} s` : null,
    },
    {
      label: "Top speed",
      value: details.topSpeed ? `${details.topSpeed} mph` : null,
    },
  ].filter((spec): spec is { label: string; value: string } => !!spec.value)

  if (specs.length === 0) return null

  return (
    <dl className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {specs.map((spec) => (
        <div
          key={spec.label}
          className="rounded-card border p-4 dark:border-neutral-800"
        >
          <dt className="text-body-sm text-neutral-500 dark:text-neutral-400">
            {spec.label}
          </dt>
          <dd className="mt-1 font-semibold tabular-nums">{spec.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Perks del coche (WEB-2). */
export function PerksList({ perks }: { perks: PerkInfo[] }) {
  if (perks.length === 0) return null

  return (
    <div className="flex flex-col gap-6">
      {perks.map(({ icon: Icon, title, description }) => (
        <div key={title} className="flex flex-row gap-8">
          <Icon className="size-6 shrink-0" />
          <div className="flex flex-col">
            <p className="font-semibold">{title}</p>
            <p className="mt-0.5 text-body-sm leading-5 text-muted-foreground">
              {description}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

/** Descripción larga: un <p> por bloque separado por líneas en blanco. */
export function Description({ paragraphs }: { paragraphs: string[] }) {
  if (paragraphs.length === 0) return null

  return (
    <div className="space-y-6">
      {paragraphs.map((paragraph, i) => (
        <p
          key={i}
          className="whitespace-pre-line text-neutral-800 dark:text-neutral-200"
        >
          {paragraph}
        </p>
      ))}
    </div>
  )
}

/** "What's included" / "Not included": cada lista solo si tiene elementos. */
export function IncludedLists({
  included,
  notIncluded,
}: {
  included: string[]
  notIncluded: string[]
}) {
  if (included.length === 0 && notIncluded.length === 0) return null

  return (
    <div className="grid gap-10 sm:grid-cols-2">
      {included.length > 0 && (
        <div>
          <SectionTitle>What&apos;s included</SectionTitle>
          <ul className="space-y-3 pt-6">
            {included.map((item) => (
              <li key={item} className="flex flex-row items-center gap-4">
                <CheckIcon className="size-4 shrink-0 [stroke-width:2.5px]" />
                <span className="text-neutral-700 dark:text-neutral-300">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {notIncluded.length > 0 && (
        <div>
          <SectionTitle>Not included</SectionTitle>
          <ul className="space-y-3 pt-6">
            {notIncluded.map((item) => (
              <li key={item} className="flex flex-row items-center gap-4">
                <XIcon className="size-4 shrink-0 text-neutral-500 [stroke-width:2.5px]" />
                <span className="text-neutral-700 dark:text-neutral-300">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

/** Vídeo del coche: embed de YouTube/Vimeo o <video> para .mp4. Otra URL, nada. */
export function CarVideo({
  url,
  carName,
}: {
  url: string | null
  carName: string
}) {
  const video = parseVideoUrl(url)
  if (!video) return null

  return (
    <div>
      <SectionTitle>Video</SectionTitle>
      <div className="mt-6 aspect-video overflow-hidden rounded-card bg-neutral-100 dark:bg-neutral-800">
        {video.kind === "embed" ? (
          <iframe
            src={video.src}
            title={`${carName} video`}
            loading="lazy"
            allow="fullscreen; picture-in-picture; encrypted-media"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            className="size-full border-0"
          />
        ) : (
          // Sin pistas de subtítulos: el vídeo lo sube el admin y no las trae.
          // eslint-disable-next-line jsx-a11y/media-has-caption
          <video
            src={video.src}
            controls
            preload="none"
            className="size-full object-cover"
          >
            Your browser does not support video playback.
          </video>
        )}
      </div>
    </div>
  )
}

/**
 * Condiciones del alquiler: depósito, millas y entrega. Cada fila sale solo si
 * hay dato real; sin ninguna, no hay bloque.
 */
export function RentalConditions({
  car,
  terms,
}: {
  car: SelectCar
  terms: CarTerms
}) {
  const rows: { label: string; value: string }[] = []

  const config = car.rentalConfiguration
  const depositAmount = Number(config?.deposit_amount)
  if (depositAmount > 0) {
    if (config?.deposit_type === "fixed") {
      rows.push({
        label: "Security deposit",
        value: formatAmountForDisplay(depositAmount, car.currency),
      })
    } else if (config?.deposit_type === "percentage") {
      rows.push({
        label: "Deposit",
        value: `${depositAmount}% of the rental`,
      })
    }
  }

  if (terms.includedMilesPerDay) {
    rows.push({
      label: "Miles included",
      value: `${terms.includedMilesPerDay.toLocaleString("en-US")} per day`,
    })
  }
  if (terms.extraMileRate != null && terms.includedMilesPerDay) {
    rows.push({
      label: "Extra miles",
      value: `${terms.extraMileRateIsFrom ? "from " : ""}${formatAmountForDisplay(
        terms.extraMileRate,
        car.currency
      )} per mile`,
    })
  }

  if (terms.deliveryFrom != null) {
    rows.push({
      label: "Delivery",
      value:
        terms.deliveryFrom > 0
          ? `from ${formatAmountForDisplay(terms.deliveryFrom, car.currency)}`
          : "free in selected areas",
    })
  }

  if (rows.length === 0) return null

  return (
    <div>
      <SectionTitle>Rental terms</SectionTitle>
      <dl className="mt-6 divide-y rounded-card border dark:divide-neutral-800 dark:border-neutral-800">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between gap-4 px-4 py-3"
          >
            <dt className="text-neutral-600 dark:text-neutral-400">
              {row.label}
            </dt>
            <dd className="font-medium tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/**
 * Resumen de requisitos del conductor. Copia lo que dice
 * `(legal)/driver-requirements/page.tsx` (sección "Summary"): si allí cambian
 * las cifras, hay que cambiarlas aquí.
 */
const DRIVER_REQUIREMENTS = [
  { label: "Age", value: "21+ (25+ for premium and specialty vehicles)" },
  {
    label: "License",
    value: "Valid driver's license held for at least 12 months",
  },
  {
    label: "Insurance",
    // La página legal dice "Carhive" (nombre de la plantilla): aquí no se
    // nombra la marca hasta que se corrijan los textos legales.
    value: "Your own auto policy or an optional protection plan at checkout",
  },
]

export function RequirementsSummary() {
  return (
    <div>
      <SectionTitle>Driver requirements</SectionTitle>
      <ul className="mt-6 space-y-3">
        {DRIVER_REQUIREMENTS.map((req) => (
          <li key={req.label} className="flex flex-row items-start gap-4">
            <CheckIcon className="mt-1 size-4 shrink-0 [stroke-width:2.5px]" />
            <span className="text-neutral-700 dark:text-neutral-300">
              <span className="font-medium">{req.label}:</span> {req.value}
            </span>
          </li>
        ))}
      </ul>
      <Link
        href="/driver-requirements"
        className="mt-4 inline-block font-medium underline underline-offset-4"
      >
        See all requirements
      </Link>
    </div>
  )
}

/** Coches parecidos con la tarjeta del listado. Sin ninguno, no hay sección. */
export function SimilarCars({ cars }: { cars: SelectCar[] }) {
  if (cars.length === 0) return null

  return (
    <section className="mx-auto w-full max-w-none border-t px-5 pb-[var(--content-padding-y)] pt-12 dark:border-neutral-800 sm:max-w-[90%] sm:px-0 xl:max-w-6xl">
      <h2 className="text-lg font-semibold lg:text-xl">Similar cars</h2>
      {/* CarCard lee los search params (fechas buscadas): necesita Suspense en
          una página estática. */}
      <Suspense fallback={null}>
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {cars.map((car) => (
            <CarCard key={car.slug} car={car} />
          ))}
        </div>
      </Suspense>
    </section>
  )
}

/** "What this car offers": las features del coche. Sin ninguna, no hay sección. */
export function CarFeatures({ features }: { features: string[] }) {
  if (features.length === 0) return null

  return (
    <div>
      <SectionTitle>What this car offers</SectionTitle>
      <div className="grid grid-cols-2 gap-4 pt-8">
        {features.map((feature) => (
          <div key={feature} className="flex flex-row items-center gap-4">
            <CheckIcon className="size-4 shrink-0 [stroke-width:2.5px]" />
            <p className="text-neutral-700 dark:text-neutral-300">{feature}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
