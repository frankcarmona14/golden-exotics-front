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
import { FadeUp } from "@/components/motion"
import { INSTAGRAM_REELS } from "@/data/instagram-reels"

import { BrowseCarTypes } from "./components/browse-car-types"
import { CallToAction } from "./components/call-to-action"
import { Faq, HOME_FAQS } from "./components/faq"
import { FeaturedFleet, pickFeaturedCars } from "./components/featured-fleet"
import { FloatingGallery } from "./components/floating-gallery"
import { Hero } from "./components/hero"
import { HomeSearch } from "./components/home-search"
import { HowItWorks } from "./components/how-it-works"
import { Events } from "./components/events"
import { InstagramReels } from "./components/instagram-reels"
import { Testimonials } from "./components/testimonials"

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

  const featured = pickFeaturedCars(cars)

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
        {/* Un solo ritmo entre secciones, y cada una aparece al llegar a
            ella (FadeUp). El buscador va pegado al hero y se ve al cargar. */}
        <div className="pt-12 lg:pt-16">
          <HomeSearch />
        </div>
        <FadeUp className="pt-16 lg:pt-28">
          <FeaturedFleet cars={featured} />
        </FadeUp>
        {/* Las fotos ya se mueven solas con el scroll: sin FadeUp. */}
        <div className="pt-16 lg:pt-28">
          <FloatingGallery cars={cars} />
        </div>
        <FadeUp className="pt-16 lg:pt-28">
          <HowItWorks />
        </FadeUp>
        <FadeUp className="pt-16 lg:pt-28">
          <BrowseCarTypes brands={brands} carCounts={carCounts} />
        </FadeUp>
        <FadeUp className="pt-16 lg:pt-28">
          <Events />
        </FadeUp>
        <FadeUp className="pt-16 lg:pt-28">
          <Testimonials />
        </FadeUp>
        <InstagramReelsBlock />
        <FadeUp className="pt-16 lg:pt-28">
          <CallToAction cars={featured} />
        </FadeUp>
        <FadeUp className="py-16 lg:pb-section lg:pt-28">
          <Faq />
        </FadeUp>
      </main>
    </>
  )
}

/** Los reels solo ocupan sitio (y margen) si hay alguno dado de alta. */
function InstagramReelsBlock() {
  if (INSTAGRAM_REELS.length === 0) return null
  return (
    <FadeUp className="pt-16 lg:pt-28">
      <InstagramReels />
    </FadeUp>
  )
}
