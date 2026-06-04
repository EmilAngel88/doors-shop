import { MAIN_NAV_LINKS, COMPANY_INFO, CATALOG_NAV_LINKS } from "@lib/door-shop"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CartButton from "@modules/layout/components/cart-button"
import RequestLink from "@modules/layout/components/request-link"
import SideMenu from "@modules/layout/components/side-menu"

export default async function Nav() {
  return (
    <div className="sticky top-0 inset-x-0 z-50 border-b border-[var(--door-line)] bg-[rgba(252,247,239,0.9)] backdrop-blur-xl">
      <div className="hidden border-b border-[rgba(222,198,175,0.45)] bg-[linear-gradient(180deg,_#4c3025_0%,_#2f1d16_100%)] text-stone-100 lg:block">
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
        <nav className="content-container flex h-20 items-center justify-between gap-6 text-sm text-[var(--door-muted)]">
          <div className="flex items-center gap-5">
            <div className="lg:hidden">
              <SideMenu catalogLinks={CATALOG_NAV_LINKS} />
            </div>
            <LocalizedClientLink
              href="/"
              className="flex flex-col"
              data-testid="nav-store-link"
            >
              <span className="font-serif text-2xl uppercase tracking-[0.25em] text-[var(--door-ink)]">
                Двери
              </span>
              <span className="-mt-1 text-[11px] uppercase tracking-[0.32em] text-[var(--door-muted)]">
                салон и монтаж
              </span>
            </LocalizedClientLink>
          </div>

          <div className="hidden flex-1 items-center justify-center gap-8 lg:flex">
            {MAIN_NAV_LINKS.map((link) => (
              <LocalizedClientLink
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[var(--door-ink)]"
              >
                {link.label}
              </LocalizedClientLink>
            ))}
          </div>

          <div className="flex flex-1 items-center justify-end gap-4">
            <LocalizedClientLink
              href="/contacts#callback"
              className="hidden rounded-full border border-[var(--door-line)] bg-white/70 px-5 py-2 text-sm font-medium text-[var(--door-ink)] transition-colors hover:border-[var(--door-accent)] hover:bg-[var(--door-dark-bottom)] hover:text-white md:inline-flex"
            >
              Заказать звонок
            </LocalizedClientLink>
            <div className="flex items-center gap-4">
              <RequestLink />
              <LocalizedClientLink
                className="hidden text-[var(--door-muted)] hover:text-[var(--door-ink)] sm:inline-flex"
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
