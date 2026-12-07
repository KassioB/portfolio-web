import { Code2, Monitor, Palette } from "lucide-react"
import type { Service } from "./types"

// Ícones: qualquer ícone do lucide-react (https://lucide.dev/icons).
export const services: Service[] = [
  {
    icon: Monitor,
    title: "Desenvolvimento de sites",
    description:
      "Crio sites a partir do seu design pronto. Seja uma landing page ou um site institucional, faço com que ele fique bonito e funcione bem em qualquer dispositivo.",
  },
  {
    icon: Palette,
    title: "Web design",
    description:
      "Posso desenhar seu site do zero. Crio interfaces modernas, simples e fáceis de usar, alinhadas à sua marca e aos seus objetivos.",
  },
  {
    icon: Code2,
    title: "Desenvolvimento com React",
    description:
      "Desenvolvo aplicações web dinâmicas usando React e Next.js, tornando-as fáceis de escalar e manter. É uma ótima escolha para sites complexos e interativos.",
  },
]
