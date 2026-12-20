"use client"

import { useRef } from "react"
import Link from "next/link"
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion"

import { SectionHeading } from "@/components/section-heading"

/** Los pasos son el flujo real: búsqueda, reserva con pago online, recogida o entrega. */
const STEPS = [
  {
    title: "Choose your car and dates",
    text: "Pick your dates and you only see the cars that are free for them, with the daily price up front.",
  },
  {
    title: "Book and pay online",
    text: "Reserve in a few minutes. Taxes and any fees are itemized, and you see the full total before you pay.",
  },
  {
    title: "Pick it up or get it delivered",
    text: "Collect the car next to Miami International Airport, or have it delivered anywhere from Miami to West Palm Beach.",
  },
]

/**
 * Un paso de la línea de tiempo: el número se enciende y el texto entra
 * cuando el paso llega a la mitad de la pantalla.
 */
function Step({
  index,
  title,
  text,
  last,
}: {
  index: number
  title: string
  text: string
  last: boolean
}) {
  const ref = useRef<HTMLLIElement>(null)
  const reached = useInView(ref, { once: true, margin: "0px 0px -45% 0px" })
  const reduceMotion = useReducedMotion()
  const shown = reached || Boolean(reduceMotion)
  // El tramo de línea hasta el paso siguiente se rellena mientras este paso
  // cruza la mitad de la pantalla.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 55%", "end 55%"],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <li ref={ref} className="relative grid grid-cols-[3.5rem_1fr] gap-6 pb-16 last:pb-0 sm:grid-cols-[4.5rem_1fr] sm:gap-10 lg:pb-24">
      {/* Tramo desde el centro de este número hasta el siguiente: gris de
          fondo y amarillo encima. Centrado: mitad del número menos 1px; sin
          translate, porque framer-motion escribe su propio transform. */}
      {!last && (
        <>
          <span
            aria-hidden
            className="absolute bottom-0 left-[27px] top-7 w-0.5 bg-border sm:left-[35px] sm:top-9"
          />
          <motion.span
            aria-hidden
            style={{ scaleY: reduceMotion ? 1 : progress }}
            className="absolute bottom-0 left-[27px] top-7 w-0.5 origin-top bg-accent sm:left-[35px] sm:top-9"
          />
        </>
      )}
      <span
        aria-hidden
        className={`relative z-10 flex size-14 items-center justify-center rounded-full border-2 font-display text-heading-sm font-semibold tabular-nums transition-colors duration-500 sm:size-[4.5rem] sm:text-heading ${
          shown
            ? "border-accent bg-accent text-accent-foreground"
            : "border-border bg-background text-muted-foreground"
        }`}
      >
        {index + 1}
      </span>
      <motion.div
        data-motion=""
        initial={reduceMotion ? false : { opacity: 0, y: 32 }}
        animate={shown ? { opacity: 1, y: 0 } : undefined}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="pt-2 sm:pt-4"
      >
        <p className="text-body-sm font-medium text-muted-foreground">
          Step {index + 1}
        </p>
        <h3 className="mt-1 font-display text-heading-sm font-semibold sm:text-heading">
          {title}
        </h3>
        <p className="mt-3 max-w-lg text-pretty text-body text-muted-foreground lg:text-subheading">
          {text}
        </p>
      </motion.div>
    </li>
  )
}

/**
 * Cómo se alquila, paso a paso hacia abajo. Una línea vertical une los
 * números y se rellena con el scroll; cada paso aparece al llegar a él.
 */
export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="scroll-mt-24"
    >
      <div className="mx-auto max-w-none px-5 sm:max-w-[90%] sm:px-0 lg:max-w-3xl">
        <SectionHeading id="how-it-works-title" title="How it works" />
        <ol className="mt-12 lg:mt-16">
          {STEPS.map((step, index) => (
            <Step
              key={step.title}
              index={index}
              last={index === STEPS.length - 1}
              {...step}
            />
          ))}
        </ol>
        {/* Requisitos en una línea, del resumen de /driver-requirements. */}
        <p className="mt-12 text-pretty border-t border-border pt-6 text-body text-muted-foreground lg:mt-16">
          <span className="font-semibold text-foreground">To rent, you need:</span>{" "}
          to be 21 or older (25 for premium and specialty cars), a driver&apos;s
          license held for at least 12 months, and a credit or debit card in
          your name.{" "}
          <Link
            href="/driver-requirements"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Driver requirements
          </Link>
        </p>
      </div>
    </section>
  )
}
