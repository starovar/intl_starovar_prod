import {
  Beer,
  Apple,
  CupSoda,
  FlaskRound,
  BottleWine,
  Sparkles,
  Package,
  Wrench,
  PhoneIcon,
  InfoIcon,
  ShieldIcon,
  FileTextIcon,
} from "lucide-react";

export type SectionKey =
  | "products"
  | "accessories"
  | "equipment"
  | "business"
  | "stores"
  | "company"
  | "contact";

export type SectionType = "single" | "group";

export interface MenuItem {
  label: string;
  href: string;
  icon: () => React.ReactNode;
}

export interface MenuGroup {
  title: string;
  items: MenuItem[];
}

export interface MenuSection {
  key: SectionKey;
  title: string;
  type: SectionType;
  groups: MenuGroup[];
}

export function getLocalizedMenu(
  t: (key: string) => string,
  p: (key: string) => string
): MenuSection[] {
  return [
    {
      key: "products",
      title: t("products"),
      type: "group",
      groups: [
        {
          title: "/products", // 👈 Добавим общий пункт
          items: [
            {
              label: t("allProducts"), // например: "Вся продукція"
              href: "/products",
              icon: () => <Package size={16} />,
            },
          ],
        },
        {
          title: t("packaged"),
          items: [
            {
              label: p("beer"),
              href: "/products/packaged/beer",
              icon: () => <BottleWine size={16} />,
            },
            {
              label: p("cider"),
              href: "/products/packaged/cider",
              icon: () => <Apple size={16} />,
            },
            {
              label: p("wine"),
              href: "/products/packaged/wine",
              icon: () => <BottleWine size={16} />,
            },
            {
              label: p("energy"),
              href: "/products/packaged/energy",
              icon: () => <Sparkles size={16} />,
            },
            {
              label: p("shake"),
              href: "/products/packaged/shake",
              icon: () => <CupSoda size={16} />,
            },
          ],
        },
        {
          title: t("draft"),
          items: [
            {
              label: p("beer"),
              href: "/products/draft/beer",
              icon: () => <Beer size={16} />,
            },
            {
              label: p("cider"),
              href: "/products/draft/cider",
              icon: () => <Apple size={16} />,
            },
            {
              label: p("wine"),
              href: "/products/draft/wine",
              icon: () => <BottleWine size={16} />,
            },
            {
              label: p("nonAlcoholic"),
              href: "/products/draft/non-alcoholic",
              icon: () => <FlaskRound size={16} />,
            },
          ],
        },
      ],
    },
    {
      key: "accessories",
      title: t("accessories"),
      type: "single",
      groups: [
        {
          title: "",
          items: [
            {
              label: t("accessories"),
              href: "/distribution/accessories",
              icon: () => <Package size={16} />,
            },
          ],
        },
      ],
    },
    {
      key: "equipment",
      title: t("equipment"),
      type: "single",
      groups: [
        {
          title: "",
          items: [
            {
              label: t("equipment"),
              href: "/distribution/equipment",
              icon: () => <Wrench size={16} />,
            },
          ],
        },
      ],
    },
    {
      key: "business",
      title: t("business"),
      type: "single",
      groups: [
        {
          title: "",
          items: [
            {
              label: t("business"),
              href: "/business",
              icon: () => <ShieldIcon size={16} />,
            },
          ],
        },
      ],
    },
    {
      key: "stores",
      title: t("stores"),
      type: "single",
      groups: [
        {
          title: "",
          items: [
            {
              label: t("stores"),
              href: "/stores",
              icon: () => <Sparkles size={16} />,
            },
          ],
        },
      ],
    },
    {
      key: "company",
      title: t("company"),
      type: "group",
      groups: [
        {
          title: "/about", // 👈 Добавим общий пункт
          items: [
            {
              label: t("aboutCompany"), // например: "Про компанію"
              href: "/about",
              icon: () => <InfoIcon size={16} />,
            },
          ],
        },
        {
          title: t("aboutGroup"),
          items: [
            {
              label: t("about"),
              href: "/about",
              icon: () => <InfoIcon size={16} />,
            },
            {
              label: t("certificates"),
              href: "/certificates",
              icon: () => <ShieldIcon size={16} />,
            },
            {
              label: t("contact"),
              href: "/contact",
              icon: () => <PhoneIcon size={16} />,
            },
          ],
        },
        {
          title: t("aboutPolicy"), // вторая колонка без заголовка
          items: [
            {
              label: t("alcoholPolicy"),
              href: "/alcohol-policy",
              icon: () => <FileTextIcon size={16} />,
            },
            {
              label: t("terms"),
              href: "/terms",
              icon: () => <FileTextIcon size={16} />,
            },
            {
              label: t("privacy"),
              href: "/privacy-policy",
              icon: () => <ShieldIcon size={16} />,
            },
          ],
        },
      ],
    },
    {
      key: "contact",
      title: t("contact"),
      type: "single",
      groups: [
        {
          title: "",
          items: [
            {
              label: t("contact"),
              href: "/contact",
              icon: () => <PhoneIcon size={16} />,
            },
          ],
        },
      ],
    },
  ];
}
