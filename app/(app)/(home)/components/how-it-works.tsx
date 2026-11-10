import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion"

/** Los pasos son el flujo real: búsqueda, reserva con pago online, recogida o entrega. */
const STEPS = [
  {
    title: "Choose your car and dates",
    text: "Pick a car and your dates. You only see cars that are free for them, with the daily price up front.",
  },
  {
    title: "Book and pay online",
    text: "Reserve in a few minutes and pay securely online. The full price breakdown is shown before you pay.",
  },
  {
    title: "Pick up or get it delivered",
    text: "Pick up next to Miami International Airport, or have the car delivered to you in South Florida.",
  },
]

export function HowItWorks() {
  return (
    <section aria-labelledby="how-it-works-title">
      <div className="mx-auto max-w-none px-5 sm:max-w-[90%] sm:px-0 lg:max-w-page">
        <FadeUp>
          <div className="text-center">
            <p className="mb-3 text-caption font-semibold uppercase tracking-[0.2em] text-subtle">
              How it works
            </p>
            <h2
              id="how-it-works-title"
              className="text-balance text-heading-sm sm:text-heading lg:text-heading-lg"
            >
              Rent in Three Simple Steps
            </h2>
          </div>
        </FadeUp>
        <StaggerContainer className="grid gap-5 pt-8 sm:grid-cols-3 lg:gap-6 lg:pt-10">
          {STEPS.map((step, index) => (
            <StaggerItem key={step.title}>
              <div className="h-full rounded-card border border-border bg-card p-6 shadow-lift dark:border-transparent dark:shadow-none">
                <span className="flex size-9 items-center justify-center rounded-full bg-accent font-display text-body-sm font-semibold text-accent-foreground">
                  {index + 1}
                </span>
                <h3 className="mt-5 font-display text-subheading font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-pretty text-body-sm text-muted-foreground lg:text-body">
                  {step.text}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
