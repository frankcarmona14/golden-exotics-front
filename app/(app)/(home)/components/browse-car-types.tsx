"use client"

import Link from "next/link"

import type { Brand } from "@/db/queries/brand-repository"

import { SectionHeading } from "@/components/section-heading"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { BrandCard } from "@/components/brand-card"

export function BrowseCarTypes({
  brands,
  carCounts,
}: {
  brands: Brand[]
  carCounts: Record<string, number>
}) {
  if (brands.length === 0) return null

  return (
    <section>
      <div className="mx-auto w-full max-w-none px-5 sm:max-w-[90%] sm:px-0 2xl:max-w-8xl">
        <SectionHeading
          title="Browse by brand"
          action={
            <Link
              href="/brands"
              className="hidden text-body-sm font-semibold underline underline-offset-4 md:inline"
            >
              All brands
            </Link>
          }
        />

        <div className="pt-8 lg:pt-10">
          <div className="relative">
            <Carousel>
              <CarouselContent className="m-0 space-x-4 sm:space-x-5">
                {brands.map((brand) => (
                  <CarouselItem
                    key={brand.handle}
                    className="relative basis-[88%] p-0 sm:basis-[70%] lg:basis-[48%] xl:basis-2/5"
                  >
                    <BrandCard
                      brand={brand}
                      carCount={carCounts[brand.handle]}
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-4 z-30 lg:-left-12" />
              <CarouselNext className="-right-4 z-30 lg:-right-12" />
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  )
}
