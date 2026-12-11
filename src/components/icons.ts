/** Icons used by the content (Lucide, bundled with the site: nothing loads from outside). */
import {
  BellRing,
  Bike,
  Briefcase,
  Building2,
  Car,
  Coins,
  Dog,
  FileText,
  Flower2,
  Heart,
  HeartHandshake,
  House,
  MonitorSmartphone,
  PawPrint,
  Scale,
  Search,
  Send,
  Shield,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Stethoscope,
  Store,
  Sun,
  TreeDeciduous,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { AdvisoryIcon, SituationIcon } from "@/lib/content";
import type { ProductIcon } from "@/lib/products";

export const situationIcons: Record<SituationIcon, LucideIcon> = {
  leaf: Flower2,
  heart: Heart,
  home: House,
  doc: FileText,
  bag: ShoppingBag,
  phone: Smartphone,
  paw: PawPrint,
  car: Car,
  tree: TreeDeciduous,
  shield: Shield,
  work: Briefcase,
  sun: Sun,
};

export const advisoryIcons: Record<AdvisoryIcon, LucideIcon> = {
  bike: Bike,
  store: Store,
  building: Building2,
  monitor: MonitorSmartphone,
  stethoscope: Stethoscope,
  care: HeartHandshake,
  dog: Dog,
  wrench: Wrench,
};

export const productIcons: Record<ProductIcon, LucideIcon> = {
  scale: Scale,
  send: Send,
  search: Search,
  coins: Coins,
  bell: BellRing,
  spark: Sparkles,
  shield: ShieldCheck,
};
