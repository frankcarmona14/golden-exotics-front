import { cn } from "@/lib/utils"

/**
 * Encabezado de las secciones de la home: titular, entradilla opcional y una
 * acción a la derecha en escritorio. Sin etiquetas decorativas ni animación:
 * el titular tiene que funcionar solo.
 */
export function SectionHeading({
  id,
  title,
  intro,
  action,
  className,
}: {
  id?: string
  title: string
  intro?: string
  action?: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div>
        <h2
          id={id}
          className="max-w-2xl text-balance font-display text-heading font-semibold lg:text-heading-lg"
        >
          {title}
        </h2>
        {intro && (
          <p className="mt-3 max-w-xl text-pretty text-body text-muted-foreground lg:text-subheading">
            {intro}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  )
}
