import { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { getCarBySlug, getCars } from "@/db/queries/car-repository"

import {
  pickSimilarCars,
  readCarDetails,
  splitParagraphs,
} from "@/lib/car-details"
import { framingFor } from "@/lib/image-framing"
import { getCarTerms } from "@/lib/medusa/store"
import { resolvePerks } from "@/lib/perks"
import { buildCarMetadata } from "@/lib/seo/metadata"
import {
  buildCarBreadcrumbJsonLd,
  buildCarProductJsonLd,
} from "@/lib/seo/structured-data"

import { FilledStarIcon } from "@/components/icons/filled-star"
import { FramedImage } from "@/components/framed-image"
import { JsonLd } from "@/components/json-ld"

import { ShowAllPhotosButton } from "./components/image-gallery"
import {
  CarFeatures,
  CarVideo,
  Description,
  IncludedLists,
  PerksList,
  RentalConditions,
  RequirementsSummary,
  SimilarCars,
  SpecsBlock,
} from "./components/car-sections"
import { ReserveCard } from "./components/reserve-card"

export async function generateMetadata({
  params,
}: CarDetailsPageProps): Promise<Metadata> {
  const car = await getCarBySlug(params.slug)

  if (!car) return {}

  return buildCarMetadata(car)
}

export async function generateStaticParams() {
  const cars = await getCars()
  return cars.map((car) => ({ slug: car.slug }))
}

interface CarDetailsPageProps {
  params: { slug: string }
}

export default async function CarDetailsPage({ params }: CarDetailsPageProps) {
  const car = await getCarBySlug(params.slug)

  if (!car) {
    notFound()
  }

  const images =
    car.images.length > 0 ? car.images : [car.imageUrl].filter(Boolean)
  const mainImage = images[0]
  const secondImage = images[1]
  const thirdImage = images[2]
  const frame = (url: string | undefined) => framingFor(car.metadata, url)

  const details = readCarDetails(car.metadata)
  const [terms, allCars] = await Promise.all([
    car.medusaProductId ? getCarTerms(car.medusaProductId) : null,
    getCars(),
  ])
  const similarCars = pickSimilarCars(car, allCars, 3)
  const perks = resolvePerks(details.perks)
  const paragraphs = splitParagraphs(car.description)

  return (
    <main
      id="main-content"
      className="[--content-padding-y:32px] [--reserve-card-width:370px] md:[--content-padding-y:56px]"
      style={
        {
          "--reserve-card-top-offset":
            "calc(var(--site-header-height) + var(--content-padding-y)",
        } as React.CSSProperties
      }
    >
      <JsonLd
        data={[buildCarProductJsonLd(car), buildCarBreadcrumbJsonLd(car)]}
      />
      <div className="mx-auto w-full max-w-none p-0 md:max-w-[90%] xl:max-w-6xl">
        <div className="px-5 pt-6 md:px-0 md:pt-8">
          <h1 className="text-balance text-heading-sm md:text-heading">
            {car.name}
          </h1>
        </div>
        <div className="md:pt-4">
          <div className="relative grid h-80 grid-cols-1 grid-rows-1 gap-3 md:h-[34rem] md:grid-cols-4 md:grid-rows-2">
            <ShowAllPhotosButton images={images} carName={car.name} />
            {/* Imagen principal. Los sizes siguen la rejilla (3/4 del contenedor,
                que en xl se fija en max-w-6xl) para no servir el doble de píxeles. */}
            <div className="relative overflow-hidden md:col-span-3 md:row-span-2 md:rounded-l-card">
              {mainImage ? (
                <FramedImage framing={frame(mainImage)}>
                  {(style) => (
                    <Image
                      src={mainImage}
                      alt={car.name}
                      priority
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1279px) 68vw, 864px"
                      className="object-cover"
                      style={style}
                    />
                  )}
                </FramedImage>
              ) : (
                <div className="flex size-full items-center justify-center bg-neutral-100 dark:bg-neutral-800">
                  <span className="text-neutral-400">Sin imagen</span>
                </div>
              )}
            </div>
            {/* Segunda imagen (arriba-derecha). Sin priority: está oculta en
                móvil y precargarla competiría con la principal, que es el LCP. */}
            <div className="relative col-span-1 row-span-1 hidden overflow-hidden rounded-tr-card md:block">
              {secondImage ? (
                <FramedImage framing={frame(secondImage)}>
                  {(style) => (
                    <Image
                      src={secondImage}
                      alt={`${car.name} - 2`}
                      fill
                      sizes="(max-width: 1279px) 23vw, 288px"
                      className="object-cover"
                      style={style}
                    />
                  )}
                </FramedImage>
              ) : mainImage ? (
                <Image
                  src={mainImage}
                  alt={`${car.name} - 2`}
                  fill
                  sizes="(max-width: 1279px) 23vw, 288px"
                  className="object-cover object-right"
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-neutral-100 dark:bg-neutral-800" />
              )}
            </div>
            {/* Tercera imagen (abajo-derecha) */}
            <div className="relative col-span-1 row-span-1 hidden overflow-hidden rounded-br-card md:block">
              {thirdImage ? (
                <FramedImage framing={frame(thirdImage)}>
                  {(style) => (
                    <Image
                      src={thirdImage}
                      alt={`${car.name} - 3`}
                      fill
                      sizes="(max-width: 1279px) 23vw, 288px"
                      className="object-cover"
                      style={style}
                    />
                  )}
                </FramedImage>
              ) : mainImage ? (
                <Image
                  src={mainImage}
                  alt={`${car.name} - 3`}
                  fill
                  sizes="(max-width: 1279px) 23vw, 288px"
                  className="object-cover object-bottom"
                />
              ) : (
                <div className="flex size-full items-center justify-center bg-neutral-100 dark:bg-neutral-800" />
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="py-[var(--content-padding-y)]">
        <div className="mx-auto w-full max-w-none px-5 sm:max-w-[90%] sm:px-0 xl:max-w-6xl">
          {/* Una sola ReserveCard. En móvil el grid es una columna y el orden del
              DOM (specs, tarjeta, resto) la deja tras la línea de specs. En
              escritorio la tarjeta ocupa la columna derecha en las dos filas y su
              sticky sigue a la columna izquierda. */}
          <div className="grid w-full grid-cols-1 md:grid-cols-[1fr_auto] md:grid-rows-[auto_1fr] md:gap-x-24">
            <div className="text-balance md:col-start-1 md:row-start-1">
              <div className="flex flex-wrap items-center gap-1 text-body-sm capitalize text-neutral-800 dark:text-neutral-200 lg:text-body">
                {details.year && (
                  <>
                    <span>{details.year}</span>
                    <span className="text-xl">·</span>
                  </>
                )}
                <span>{car.seats} seats</span>
                <span className="text-xl">·</span>
                <span>{car.powertrain}</span>
                <span className="text-xl">·</span>
                <span>{car.transmission}</span>
                {car.unlimitedMileage && (
                  <>
                    <span className="text-xl">·</span>
                    <span>Unlimited mileage</span>
                  </>
                )}
              </div>
              {Number(car.rating) > 0 && (
                <div className="pt-1">
                  <div className="flex items-center gap-1 text-body font-medium lg:text-body">
                    <div className="flex items-center gap-1">
                      <FilledStarIcon className="inline-flex size-[15px] shrink-0" />
                      <span className="tabular-nums">{car.rating}</span>
                    </div>
                    {Number(car.reviewCount) > 0 && (
                      <>
                        <span className="text-xl">·</span>
                        <span className="text-neutral-800 dark:text-neutral-200">
                          {car.reviewCount} reviews
                        </span>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:w-[var(--reserve-card-width)]">
              <div className="md:sticky md:top-[var(--reserve-card-top-offset)]">
                <ReserveCard car={car} />
              </div>
            </div>

            {/* Cada sección es un hijo directo y las vacías no pintan nada: el
                separador es un borde entre hijos (divide-y), así que nunca
                queda uno suelto. */}
            <div className="mt-8 divide-y text-balance dark:divide-neutral-800 md:col-start-1 md:row-start-2 [&>*]:py-10 [&>:first-child]:pt-0 [&>:last-child]:pb-0">
              <PerksList perks={perks} />
              <SpecsBlock details={details} />
              <Description paragraphs={paragraphs} />
              <IncludedLists
                included={details.included}
                notIncluded={details.notIncluded}
              />
              <CarFeatures features={car.features} />
              <CarVideo url={details.videoUrl} carName={car.name} />
              {terms && <RentalConditions car={car} terms={terms} />}
              <RequirementsSummary />
            </div>
          </div>
        </div>
      </div>
      <SimilarCars cars={similarCars} />
    </main>
  )
}
