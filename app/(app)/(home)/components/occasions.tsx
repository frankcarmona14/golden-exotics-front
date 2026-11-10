import Link from "next/link"

import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion"

type Occasion = {
  title: string
  text: string
  /** Trazos de un icono de 24x24 (estilo lineal, como el resto de iconos). */
  paths: string[]
  href: string
  cta: string
}

/** Sin fotos de eventos: solo iconos. Textos sin promesas que no podamos cumplir. */
const OCCASIONS: Occasion[] = [
  {
    title: "Weddings",
    text: "Arrive in a car that matches the day.",
    paths: [
      "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
    ],
    href: "/cars",
    cta: "Browse cars",
  },
  {
    title: "Birthdays",
    text: "Make the celebration unforgettable.",
    paths: [
      "M20 12v10H4V12",
      "M2 7h20v5H2z",
      "M12 22V7",
      "M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z",
      "M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z",
    ],
    href: "/cars",
    cta: "Browse cars",
  },
  {
    title: "Miami F1 Grand Prix",
    text: "Race weekend in Miami, in style.",
    paths: ["M4 22V4", "M4 4h16l-3 5 3 5H4"],
    href: "/contact",
    cta: "Ask us",
  },
  {
    title: "Art Basel",
    text: "Get around Miami Art Week in style.",
    paths: [
      "M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.4A3.6 3.6 0 0 0 21 8.8C21 5.6 17 3 12 3z",
      "M7.5 11h.01M10 7.5h.01M14.5 7.5h.01",
    ],
    href: "/contact",
    cta: "Ask us",
  },
  {
    title: "Photo shoots",
    text: "Tell us what you have in mind.",
    paths: [
      "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z",
      "M12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    ],
    href: "/contact",
    cta: "Ask us",
  },
]

export function Occasions() {
  return (
    <section aria-labelledby="occasions-title">
      <div className="mx-auto max-w-none px-5 sm:max-w-[90%] sm:px-0 lg:max-w-page">
        <FadeUp>
          <div className="text-center">
            <p className="mb-3 text-caption font-semibold uppercase tracking-[0.2em] text-subtle">
              Occasions
            </p>
            <h2
              id="occasions-title"
              className="text-balance text-heading-sm sm:text-heading lg:text-heading-lg"
            >
              A Car for Every Occasion
            </h2>
          </div>
        </FadeUp>
        <StaggerContainer className="grid gap-5 pt-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 lg:pt-10">
          {OCCASIONS.map(({ title, text, paths, href, cta }) => (
            <StaggerItem key={title}>
              <div className="flex h-full flex-col rounded-card border border-border bg-card p-6 shadow-lift dark:border-transparent dark:shadow-none">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden
                  className="size-7 text-accent-text"
                >
                  {paths.map((d) => (
                    <path key={d} d={d} />
                  ))}
                </svg>
                <h3 className="mt-4 font-display text-subheading font-semibold">
                  {title}
                </h3>
                <p className="mt-2 flex-1 text-pretty text-body-sm text-muted-foreground lg:text-body">
                  {text}
                </p>
                <Link
                  href={href}
                  className="mt-4 inline-block text-body-sm font-semibold underline underline-offset-4"
                >
                  {cta}
                </Link>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
