"use client"

import { ReactNode, useEffect, useState } from "react"
import { usePathname } from "next/navigation"

import { cn } from "@/lib/utils"

/** Routes whose first section (`[data-header-overlay]`) runs under the bar. */
const OVERLAY_ROUTES = new Set(["/"])

/**
 * The sticky bar around the site nav. On a route that opens with a full-bleed
 * hero, it is transparent with white content only while the page is at the
 * very top, so the video shows through; as soon as the page scrolls it takes
 * its blurred background back. Children style themselves for the
 * transparent state with `group-data-[transparent]/header:`.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const overlayRoute = OVERLAY_ROUTES.has(pathname ?? "")
  // Starts transparent on those routes so the first paint already matches.
  const [overHero, setOverHero] = useState(overlayRoute)

  useEffect(() => {
    if (!overlayRoute) {
      setOverHero(false)
      return
    }
    // Transparente solo arriba del todo. En cuanto se baja, fondo con blur:
    // sobre el vídeo, el texto blanco del menú se mezclaba con el titular y
    // los botones del hero.
    const update = () => setOverHero(window.scrollY < 8)
    update()
    window.addEventListener("scroll", update, { passive: true })
    window.addEventListener("resize", update)
    return () => {
      window.removeEventListener("scroll", update)
      window.removeEventListener("resize", update)
    }
  }, [overlayRoute])

  return (
    <div
      data-header-shell
      data-transparent={overHero || undefined}
      className={cn(
        "group/header sticky top-0 z-50 transition-[background-color,backdrop-filter] duration-300 ease-out",
        overHero
          ? "bg-transparent"
          : "bg-[hsla(0,0%,100%,.88)] backdrop-blur-md backdrop-saturate-[1.8] dark:bg-background/80"
      )}
    >
      {children}
    </div>
  )
}
