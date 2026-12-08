/** Icons used by the content (Lucide, bundled with the site: nothing loads from outside). */
import {
  Bike,
  Briefcase,
  Building2,
  Car,
  Dog,
  FileText,
  Flower2,
  Heart,
  HeartHandshake,
  House,
  MonitorSmartphone,
  PawPrint,
  Shield,
  ShoppingBag,
  Smartphone,
  Stethoscope,
  Store,
  Sun,
  TreeDeciduous,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { AdvisoryIcon, SituationIcon } from "@/lib/content";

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
