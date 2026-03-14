import { 
  BottleWine,
  Package,
  Wrench,
  Shield,
  Store,
  Info,
  Phone,
} from "lucide-react";
import { SectionKey } from "./menuData";
import React from "react";

export const sectionIcons: Record<SectionKey, () => React.ReactNode> = {
  products: () => <BottleWine size={18} strokeWidth={1.5} />,
  accessories: () => <Package size={18} strokeWidth={1.5} />,
  equipment: () => <Wrench size={18} strokeWidth={1.5} />,
  business: () => <Shield size={18} strokeWidth={1.5} />,
  stores: () => <Store size={18} strokeWidth={1.5} />,
  company: () => <Info size={18} strokeWidth={1.5} />,
  contact: () => <Phone size={18} strokeWidth={1.5} />,
};
 