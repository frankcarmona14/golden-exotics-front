"use client"

import { useRef } from "react"
import Link from "next/link"
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion"

import type { SelectCar } from "@/lib/schema-types"
import { cn } from "@/lib/utils"
import CldImage from "@/components/cld-image"

/**
 * Posición, tamaño y velocidad de cada foto alrededor del titular. Una
 * velocidad mayor se desplaza más al hacer scroll: así se notan capas.
 * Las dos últimas solo salen en pantallas grandes.
 */
const SLOTS = [
  { className: "left-[2%] top-[4%] w-[38%] sm:w-[24%] lg:w-[17%]", speed: 140 },
  { className: "right-[4%] top-[10%] w-[34%] sm:w-[22%] lg:w-[15%]", speed: 260 },
  { className: "bottom-[6%] left-[8%] w-[34%] sm:w-[20%] lg:w-[14%]", speed: 220 },
  { className: "bottom-[2%] right-[2%] w-[40%] sm:w-[26%] lg:w-[18%]", speed: 120 },
  { className: "hidden lg:block left-[22%] top-[0%] w-[10%]", speed: 320 },
  { className: "hidden lg:block right-[24%] bottom-[0%] w-[11%]", speed: 300 },
] as const

/** Fotos distintas de la flota: la principal de cada coche y luego su galería. */
function pickPhotos(cars: SelectCar[], max: number) {
  const seen = new Set<string>()
  const photos: { src: string; alt: string }[] = []
  const lists = cars.map((car) => [car.imageUrl, ...(car.images ?? [])])
  for (let i = 0; photos.length < max; i++) {
    let added = false
    cars.forEach((car, c) => {
      const src = lists[c][i]
      if (!src || seen.has(src) || photos.length >= max) return
      seen.add(src)
      photos.push({ src, alt: car.name })
      added = true
    })
    if (!added && cars.every((_, c) => i >= lists[c].length)) break
  }
  return photos
}

function FloatingPhoto({
  photo,
  slot,
  progress,
  index,
}: {
  photo: { src: string; alt: string }
  slot: (typeof SLOTS)[number]
  progress: MotionValue<number>
  index: number
}) {
  const reduceMotion = useReducedMotion()
  const y = useTransform(progress, [0, 1], [slot.speed / 2, -slot.speed / 2])
  return (
    <motion.div
      style={reduceMotion ? undefined : { y }}
      className={cn("absolute", slot.className)}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-card bg-muted shadow-2xl shadow-black/30",
          index % 2 === 0 ? "aspect-[4/5]" : "aspect-[5/4]"
        )}
      >
        <CldImage
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 18vw, (min-width: 640px) 26vw, 40vw"
          className="object-cover"
        />
      </div>
    </motion.div>
  )
}

/**
 * Titular grande con fotos de la flota flotando alrededor, cada una a su
 * velocidad al hacer scroll. Con menos de tres fotos no se enseña.
 */
export function FloatingGallery({ cars }: { cars: SelectCar[] }) {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const photos = pickPhotos(cars, SLOTS.length)
  if (photos.length < 3) return null

  return (
    <section
      ref={ref}
      aria-labelledby="floating-gallery-title"
      className="relative mx-auto h-[34rem] max-w-none overflow-hidden sm:h-[40rem] sm:max-w-[90%] lg:h-[46rem] lg:max-w-page"
    >
      {photos.map((photo, i) => (
        <FloatingPhoto
          key={photo.src}
          photo={photo}
          slot={SLOTS[i]}
          progress={scrollYProgress}
          index={i}
        />
      ))}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-8 text-center">
        <h2
          id="floating-gallery-title"
          className="max-w-xl text-balance font-display text-heading font-semibold drop-shadow-[0_2px_16px_rgba(0,0,0,0.5)] sm:text-heading-lg lg:max-w-2xl lg:text-display"
        >
          Drive Miami in something special
        </h2>
        <Link
          href="/cars"
          className="mt-6 text-body font-semibold underline underline-offset-4"
        >
          See the fleet
        </Link>
      </div>
    </section>
  )
}
