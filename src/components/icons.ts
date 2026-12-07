/** Icons used by the content (Lucide, bundled with the site: nothing loads from outside). */
import { Briefcase, FileText, Flower2, Heart, House, Shield, ShoppingBag, Sun, TreeDeciduous, type LucideIcon } from "lucide-react";
import type { SituationIcon } from "@/lib/content";

export const situationIcons: Record<SituationIcon, LucideIcon> = {
  leaf: Flower2,
  heart: Heart,
  home: House,
  doc: FileText,
  bag: ShoppingBag,
  tree: TreeDeciduous,
  shield: Shield,
  work: Briefcase,
  sun: Sun,
};
