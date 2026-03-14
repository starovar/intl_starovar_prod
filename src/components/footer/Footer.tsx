'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { getLocalizedFooterMenu } from './footerMenuData'
import ScrollToTop from './ScrollToTop'
import Logo from '../brand/Logo'
import { Package, Info } from 'lucide-react'
import Image from 'next/image'
import TrustAndSubscribe from './TrustAndSubscribe'

export default function Footer() {
  const { locale } = useParams() as { locale: string }
  const t = useTranslations('Navbar')
  const p = useTranslations('Navbar.productsList')
  const f = useTranslations('Navbar.footer')
  const menuGroups = getLocalizedFooterMenu(t, p)

  const packaged = menuGroups.find((g) => g.title === t('packaged'))
  const draft = menuGroups.find((g) => g.title === t('draft'))
  const other = menuGroups.find((g) => g.title === t('other'))
  const company = menuGroups.find((g) => g.title === t('company'))

  const renderGroup = (group: typeof packaged) => (
    <div>
      <h4 className="font-semibold mb-4 text-[#6faa4f] uppercase tracking-wide">
  {group?.title}
</h4>

      <ul className="space-y-2">
        {group?.items.map((item, i) => (
          <li key={i}>
            <Link
              href={`/${locale}${item.href}`}
              className="group flex items-center gap-2 text-[#d6c4b2] px-2 py-1 rounded transition-all duration-150 hover:text-[#6faa4f]"
            >
              {item.icon && (
                <span className="text-[#999] group-hover:text-[#6faa4f] transition-all duration-150">
                  {item.icon()}
                </span>
              )}
              <span className="relative inline-block transition-colors duration-150 group-hover:text-[#6faa4f] after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:w-0 after:h-[1px] after:bg-[#6faa4f] after:transition-all after:duration-200 group-hover:after:w-full">
                {item.label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )

  return (
    <footer className="relative text-[#d6c4b2] border-t border-[#2a2a2a] text-base bg-gradient-to-br from-[#0c0c0c] via-[#111111] to-[#0c0c0c]">
      <Image
        src="/image/navbar/grunge-footer.jpg"
        alt=""
        fill
        priority
        className="object-cover z-[8] pointer-events-none opacity-5"
      />
      <div className="absolute inset-0 z-[6] pointer-events-none bg-gradient-to-b from-[#0c0c0c]/40 to-[#0c0c0c]/10" />

      <div className="relative z-10 max-w-full mx-auto px-6 md:px-12 xl:px-24 py-16 grid grid-cols-1 md:grid-cols-5 gap-x-8 gap-y-12">
        <div className="max-w-sm pb-6 lg:pr-6 lg:border-r border-[#2a2a2a]">
          <Logo className="mb-5 w-auto h-36" />
          <p className="text-base text-[#b0a89c] leading-relaxed tracking-wide font-light">
            {f('description')}
          </p>
        </div>

        <div className="md:col-span-2 pb-6 lg:pr-6 lg:border-r border-[#2a2a2a]">
          <h3 className="text-lg font-semibold mb-4 text-[#6faa4f] tracking-wide uppercase border-b border-[#2a2a2a] px-3 py-1.5 rounded-md flex items-center gap-2">
  <Package size={18} /> {t('products')}
</h3>

          <div className="grid grid-cols-2 gap-6">
            {packaged && renderGroup(packaged)}
            {draft && renderGroup(draft)}
          </div>
        </div>

        <div className="md:col-span-2 pb-6 pr-6">
          <h3 className="text-lg font-semibold mb-4 text-[#6faa4f] tracking-wide uppercase border-b border-[#2a2a2a] px-3 py-1.5 rounded-md flex items-center gap-2">
  <Info size={18} /> {t('information')}
</h3>

          <div className="grid grid-cols-2 gap-6">
            {other && renderGroup(other)}
            {company && renderGroup(company)}
          </div>
        </div>
      </div>

      <TrustAndSubscribe />

      <div className="relative z-10 border-t border-[#2a2a2a] px-6 md:px-12 xl:px-24 py-6 text-center text-xs text-[#888]">
        © {new Date().getFullYear()} {f('rights')}
      </div>

      <div
        className="absolute bottom-0 left-0 right-0 h-[120px] z-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.6), transparent)',
        }}
      />

      <ScrollToTop />
    </footer>
  )
}
