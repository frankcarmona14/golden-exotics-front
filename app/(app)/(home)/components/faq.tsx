import { SectionHeading } from "@/components/section-heading"
import { ChevronDownIcon } from "@/components/icons/chevron-down"

/**
 * Respuestas tomadas de /driver-requirements y /terms (la asistencia 24/7,
 * confirmada por el cliente). Depósito y millas
 * cambian por coche, por eso remiten a la ficha. Se usan también para el
 * JSON-LD FAQPage, así que el texto es plano (sin JSX).
 */
export const HOME_FAQS = [
  {
    question: "What is the minimum age to rent?",
    answer:
      "The minimum age is 21. Premium, exotic, luxury and specialty categories require drivers to be at least 25. Drivers between 21 and 24 may be charged a young-driver fee, shown at checkout.",
  },
  {
    question: "How does the security deposit work?",
    answer:
      "A refundable security deposit may be pre-authorized on your card before pick-up and released after the car is returned, subject to inspection. The amount varies by car and is shown on each car's page before you book.",
  },
  {
    question: "Are miles included?",
    answer:
      "Mileage varies by car. Each car's page shows whether it includes unlimited mileage before you book.",
  },
  {
    question: "Do I need my own insurance?",
    answer:
      "You can bring proof of personal auto insurance that extends to rentals, or add an optional protection plan at checkout. Plan terms are shown at checkout.",
  },
  {
    question: "Is there roadside assistance?",
    answer: "Yes. Roadside assistance is available 24/7 for the whole rental.",
  },
  {
    question: "Can I pay with a credit or debit card?",
    answer:
      "Yes. You need a valid credit or debit card in the Renter's name, and you must present it at pick-up.",
  },
]

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-24">
      <div className="mx-auto grid max-w-none gap-10 px-5 sm:max-w-[90%] sm:px-0 md:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] md:gap-16 lg:max-w-page">
        <SectionHeading
          id="faq-title"
          title="Frequently asked questions"
          className="md:self-start"
        />
        <div>
          {/* <details> nativo: teclado y lector de pantalla gratis, y el texto
              queda en el HTML para Google sin JavaScript. */}
          <div className="divide-y divide-border rounded-card border border-border bg-card dark:border-transparent">
            {HOME_FAQS.map(({ question, answer }) => (
              <details key={question} className="group px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-left font-display text-body font-semibold outline-none focus-visible:ring-2 focus-visible:ring-accent [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDownIcon
                    aria-hidden
                    className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180"
                  />
                </summary>
                <p className="text-pretty pb-5 text-body-sm text-muted-foreground lg:text-body">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
