import { Gamepad2, Globe, LayoutDashboard, Smartphone, type LucideIcon } from "lucide-react"
import type { ProjectCategory } from "@/content/types"
import { cn } from "@/lib/utils"

export const categoryIcons: Record<ProjectCategory, LucideIcon> = {
  web: Globe,
  mobile: Smartphone,
  jogo: Gamepad2,
  sistema: LayoutDashboard,
}

export const categorySingular: Record<ProjectCategory, string> = {
  web: "Web",
  mobile: "Mobile",
  jogo: "Jogo",
  sistema: "Sistema",
}

/** Capa feita em CSS para projetos sem imagem: nunca mostra imagem quebrada. */
export function GeneratedCover({ category, className }: { category?: ProjectCategory; className?: string }) {
  const Icon = category ? categoryIcons[category] : null
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex size-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top_left,var(--accent-soft),transparent_60%),linear-gradient(135deg,var(--surface-2),var(--surface-1))]",
        className,
      )}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:28px_28px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      {Icon ? (
        <span className="relative flex size-16 items-center justify-center rounded-2xl border border-border-strong bg-surface-1/80 text-accent">
          <Icon className="size-7" />
        </span>
      ) : null}
    </div>
  )
}
