import type { ComponentType, HTMLAttributes } from "react"

import { CircleCheckIcon } from "@/components/icons/circle-check"
import { HeadsetIcon } from "@/components/icons/headset"
import { KidIcon } from "@/components/icons/kid"
import { NavigationIcon } from "@/components/icons/navigation"
import { WifiIcon } from "@/components/icons/wifi"

export interface PerkInfo {
  title: string
  description: string
  icon: ComponentType<HTMLAttributes<SVGElement>>
}

/**
 * Catálogo código → copy de los perks (`metadata.perks`). Las descripciones
 * son genéricas: dicen lo que el perk es por definición, sin prometer nada más
 * (cobertura, precio, disponibilidad). Los códigos sin icono propio usan el
 * genérico de "incluido".
 */
export const PERK_CATALOG: Record<string, PerkInfo> = {
  gps: {
    title: "GPS navigation",
    description: "Built-in navigation to help you find your way.",
    icon: NavigationIcon,
  },
  roadside_assistance: {
    title: "Roadside assistance",
    description: "Support if the car breaks down on the road.",
    icon: HeadsetIcon,
  },
  wifi: {
    title: "Wi-Fi",
    description: "Internet access on board.",
    icon: WifiIcon,
  },
  child_seat: {
    title: "Child seat",
    description: "A child safety seat for the little ones.",
    icon: KidIcon,
  },
  bluetooth: {
    title: "Bluetooth",
    description: "Connect your phone wirelessly for calls and music.",
    icon: CircleCheckIcon,
  },
  apple_carplay: {
    title: "Apple CarPlay",
    description: "Use your iPhone apps through the car's display.",
    icon: CircleCheckIcon,
  },
  android_auto: {
    title: "Android Auto",
    description: "Use your Android phone apps through the car's display.",
    icon: CircleCheckIcon,
  },
  premium_audio: {
    title: "Premium audio",
    description: "An upgraded sound system.",
    icon: CircleCheckIcon,
  },
  heated_seats: {
    title: "Heated seats",
    description: "Seats with a built-in heating function.",
    icon: CircleCheckIcon,
  },
  ventilated_seats: {
    title: "Ventilated seats",
    description: "Seats with a built-in ventilation function.",
    icon: CircleCheckIcon,
  },
  convertible: {
    title: "Convertible",
    description: "A roof that opens for open-air driving.",
    icon: CircleCheckIcon,
  },
  backup_camera: {
    title: "Backup camera",
    description: "A rear camera to help when reversing.",
    icon: CircleCheckIcon,
  },
}

/** Perks conocidos, en el orden del admin y sin repetidos. Los desconocidos se ignoran. */
export function resolvePerks(codes: string[]): PerkInfo[] {
  return Array.from(new Set(codes))
    .map((code) => PERK_CATALOG[code])
    .filter((perk): perk is PerkInfo => Boolean(perk))
}
