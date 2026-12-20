"use client"

import { useEffect, useRef } from "react"

import { siteConfig } from "@/config/site"
import { INSTAGRAM_REELS, type InstagramReel } from "@/data/instagram-reels"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { SectionHeading } from "@/components/section-heading"

/**
 * Un reel: vídeo vertical, sin sonido y en bucle. Solo se reproduce mientras
 * está a la vista (y nunca si el usuario pide menos movimiento), y no se
 * descarga hasta acercarse: `preload="none"` + portada.
 */
function Reel({ reel }: { reel: InstagramReel }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduce) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const video = (
    <video
      ref={ref}
      src={reel.src}
      poster={reel.poster}
      muted
      loop
      playsInline
      preload="none"
      aria-label={reel.alt}
      className="size-full object-cover"
    />
  )

  return (
    <div className="relative aspect-[9/16] overflow-hidden rounded-card bg-muted">
      {reel.url ? (
        <a
          href={reel.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block size-full outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        >
          {video}
          <span className="sr-only">Open on Instagram</span>
        </a>
      ) : (
        video
      )}
    </div>
  )
}

/** Carrusel de reels descargados a mano. Sin reels, no hay sección. */
export function InstagramReels() {
  if (INSTAGRAM_REELS.length === 0) return null
  const instagram = siteConfig.contact.instagram

  return (
    <section aria-labelledby="reels-title">
      <div className="mx-auto max-w-none px-5 sm:max-w-[90%] sm:px-0 lg:max-w-page">
        <SectionHeading
          id="reels-title"
          title="On the road in Miami"
          action={
            instagram && (
              <a
                href={instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-body-sm font-semibold underline underline-offset-4"
              >
                @{instagram.handle} on Instagram
              </a>
            )
          }
        />
        <div className="pt-8 lg:pt-10">
          <Carousel opts={{ align: "start" }}>
            <CarouselContent className="m-0 space-x-4">
              {INSTAGRAM_REELS.map((reel) => (
                <CarouselItem
                  key={reel.src}
                  className="basis-[70%] p-0 sm:basis-[42%] md:basis-[30%] lg:basis-[23%]"
                >
                  <Reel reel={reel} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4 z-20 lg:-left-12" />
            <CarouselNext className="-right-4 z-20 lg:-right-12" />
          </Carousel>
        </div>
      </div>
    </section>
  )
}
