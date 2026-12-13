import { Brain, Crown, Flame, Handshake, Heart, Laugh, Leaf, Zap, type LucideIcon } from "lucide-react";
import type { Trait } from "@/data/quiz";

/** Ink icons have to stay visible on these colours, and the colours on the dark part of the card. */
export const TRAIT_LOOKS: Record<Trait, { label: string; color: string; Icon: LucideIcon }> = {
  courage: { label: "Courage", color: "#ff8552", Icon: Flame },
  brains: { label: "Brains", color: "#5aa9ff", Icon: Brain },
  heart: { label: "Heart", color: "#ff7fb2", Icon: Heart },
  humor: { label: "Humor", color: "#ffc21a", Icon: Laugh },
  calm: { label: "Calm", color: "#45d9c8", Icon: Leaf },
  loyalty: { label: "Loyalty", color: "#7ddc4f", Icon: Handshake },
  rebel: { label: "Rebel", color: "#b98cff", Icon: Zap },
  ambition: { label: "Ambition", color: "#f4e3ad", Icon: Crown },
};
