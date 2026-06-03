import { MAIN_NAV_LINKS, COMPANY_INFO } from "@lib/door-shop"
import { listCategories } from "@lib/data/categories"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import RequestLink from "@modules/layout/components/request-link"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  const categories = await listCategories({ limit: 8 })
  const rootCategories =
    categories?.filter((category) => !category.parent_category).slice(0, 6) ?? []

  return (
    <div className="sticky top-0 inset-x-0 z-50 border-b border-stone-200 bg-[rgba(248,245,240,0.9)] backdrop-blur-xl">
      <div className="hidden border-b border-stone-200 bg-stone-950 text-stone-100 lg:block">
        <div className="content-container flex h-11 items-center justify-between text-sm">
          <div className="flex items-center gap-6">
            <a href={COMPANY_INFO.phoneHref} className="hover:text-white">
              {COMPANY_INFO.phone}
            </a>
            <span className="text-stone-400">{COMPANY_INFO.scheduleWeekdays}</span>
          </div>
          <div className="flex items-center gap-5 text-stone-300">
            <LocalizedClientLink href="/contacts#measurement">
              Бесплатный замер
            </LocalizedClientLink>
            <a href={COMPANY_INFO.whatsappHref} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      <header className="relative mx-auto">
        <nav className="content-container flex h-20 items-center justify-between gap-6 text-sm text-stone-700">
          <div className="flex items-center gap-5">
            <div className="lg:hidden">
              <SideMenu categories={rootCategories} />
            </div>
            <LocalizedClientLink
              href="/"
              className="flex flex-col"
              data-testid="nav-store-link"
            >
              <span className="font-serif text-2xl uppercase tracking-[0.25em] text-stone-950">
                Двери
              </span>
              <span className="-mt-1 text-[11px] uppercase tracking-[0.32em] text-stone-500">
                салон и монтаж
              </span>
            </LocalizedClientLink>
          </div>

          <div className="hidden flex-1 items-center justify-center gap-8 lg:flex">
            {MAIN_NAV_LINKS.map((link) => (
              <LocalizedClientLink
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-stone-950"
              >
                {link.label}
              </LocalizedClientLink>
            ))}
          </div>

          <div className="flex flex-1 items-center justify-end gap-4">
            <LocalizedClientLink
              href="/contacts#callback"
              className="hidden rounded-full border border-stone-300 px-5 py-2 text-sm font-medium text-stone-900 transition-colors hover:border-stone-950 hover:bg-stone-950 hover:text-white md:inline-flex"
            >
              Заказать звонок
            </LocalizedClientLink>
            <div className="flex items-center gap-4">
              <RequestLink />
              <LocalizedClientLink
                className="hidden text-stone-600 hover:text-stone-950 sm:inline-flex"
                href="/account"
                data-testid="nav-account-link"
              >
                Кабинет
              </LocalizedClientLink>
              <CartButton />
            </div>
          </div>
        </nav>
      </header>
    </div>
  )
}
