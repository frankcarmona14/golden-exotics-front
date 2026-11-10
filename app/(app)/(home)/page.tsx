import type { Metadata } from "next"

import { siteConfig } from "@/config/site"
import {
  getBrandCarCounts,
  getActiveBrands,
} from "@/db/queries/brand-repository"
import { buildPageMetadata } from "@/lib/seo/metadata"
import { getCars } from "@/db/queries/car-repository"
import {
  buildFaqPageJsonLd,
  buildOrganizationJsonLd,
} from "@/lib/seo/structured-data"
import { JsonLd } from "@/components/json-ld"

import { BrowseCarTypes } from "./components/browse-car-types"
import { CallToAction } from "./components/call-to-action"
import { Faq, HOME_FAQS } from "./components/faq"
import { FeaturedFleet, pickFeaturedCars } from "./components/featured-fleet"
import { Hero } from "./components/hero"
import { HomeSearch } from "./components/home-search"
import { HowItWorks } from "./components/how-it-works"
import { Occasions } from "./components/occasions"
import { Trust } from "./components/trust"

export const metadata: Metadata = buildPageMetadata({
  title: "Golden Exotics | Exotic & Luxury Car Rental in Miami",
  description:
    "Rent exotic and luxury cars in Miami from the world's most iconic brands. See real daily prices, check availability and book online in minutes.",
  path: "/",
  absoluteTitle: true,
})

export default async function HomePage() {
  const [brands, carCounts, cars] = await Promise.all([
    getActiveBrands(),
    getBrandCarCounts(),
    getCars(),
  ])

  return (
    <>
      <JsonLd
        data={buildOrganizationJsonLd({
          name: siteConfig.name,
          url: siteConfig.url,
          // El icono de 512px y no logo.svg: Google pide un logo cuadrado y
          // rastreable, y el raster evita sorpresas con SVG.
          logo: "/icon-512.png",
        })}
      />
      <JsonLd data={buildFaqPageJsonLd(HOME_FAQS)} />
      <main id="main-content">
        <Hero />
        {/* One rhythm for the whole page: 56px between sections on mobile,
            80px from lg, and a wider 100px approach into the closing CTA. The
            search sits closer to the hero: it's the hero's next step. */}
        <div className="pt-12 lg:pt-16">
          <HomeSearch />
        </div>
        <div className="pt-14 lg:pt-section">
          <FeaturedFleet cars={pickFeaturedCars(cars)} />
        </div>
        <div className="pt-14 lg:pt-section">
          <BrowseCarTypes brands={brands} carCounts={carCounts} />
        </div>
        <div className="pt-14 lg:pt-section">
          <HowItWorks />
        </div>
        <div className="pt-14 lg:pt-section">
          <Trust />
        </div>
        <div className="pt-14 lg:pt-section">
          <Occasions />
        </div>
        <div className="pt-14 lg:pt-section">
          <Faq />
        </div>
        <div className="pb-14 pt-section sm:pb-section sm:pt-section-lg">
          <CallToAction />
        </div>
      </main>
    </>
  )
}
