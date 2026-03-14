import {
  Beer,
  Apple,
  BottleWine,
  Sparkles,
  CupSoda,
  Package,
  Wrench,
  Shield,
  Store,
  Info,
  Phone,
  FileText,
  Lock,
  ScrollText,
  BadgeCheck,
} from 'lucide-react';

export interface FooterMenuItem {
  label: string;
  href: string;
  icon?: () => React.ReactNode;
}

export interface FooterMenuGroup {
  title: string;
  items: FooterMenuItem[];
}

export function getLocalizedFooterMenu(
  t: (key: string) => string,
  p: (key: string) => string
): FooterMenuGroup[] {
  return [
    {
      title: t('packaged'),
      items: [
        { label: p('beer'), href: '/products/packaged/beer', icon: () => <BottleWine size={16} /> },
        { label: p('cider'), href: '/products/packaged/cider', icon: () => <Apple size={16} /> },
        { label: p('wine'), href: '/products/packaged/wine', icon: () => <BottleWine size={16} /> },
        { label: p('energy'), href: '/products/packaged/energy', icon: () => <Sparkles size={16} /> },
        { label: p('shake'), href: '/products/packaged/shake', icon: () => <CupSoda size={16} /> },
      ],
    },
    {
      title: t('draft'),
      items: [
        { label: p('beer'), href: '/products/draft/beer', icon: () => <Beer size={16} /> },
        { label: p('cider'), href: '/products/draft/cider', icon: () => <Apple size={16} /> },
        { label: p('wine'), href: '/products/draft/wine', icon: () => <BottleWine size={16} /> },
        { label: p('nonAlcoholic'), href: '/products/draft/non-alcoholic', icon: () => <CupSoda size={16} /> },
      ],
    },
    {
      title: t('other'),
      items: [
        { label: t('accessories'), href: '/distribution/pet', icon: () => <Package size={16} /> },
        { label: t('equipment'), href: '/distribution/equipment', icon: () => <Wrench size={16} /> },
        { label: t('business'), href: '/business', icon: () => <Shield size={16} /> },
        { label: t('stores'), href: '/stores', icon: () => <Store size={16} /> },
      ],
    },
    {
      title: t('company'),
      items: [
        { label: t('about'), href: '/about', icon: () => <Info size={16} /> },
        { label: t('alcoholPolicy'), href: '/legal/alcohol-policy', icon: () => <FileText size={16} /> },
        { label: t('certificates'), href: '/legal/certificates', icon: () => <BadgeCheck size={16} /> },
        { label: t('privacy'), href: '/legal/privacy-policy', icon: () => <Lock size={16} /> },
        { label: t('terms'), href: '/legal/terms-of-use', icon: () => <ScrollText size={16} /> },
        { label: t('contact'), href: '/contact', icon: () => <Phone size={16} /> },
      ],
    },
  ];
}
