import { listCategories } from "@lib/data/categories"
import { Text } from "@modules/common/components/ui"
import { COMPANY_INFO, MAIN_NAV_LINKS } from "@lib/door-shop"
import { CATALOG_BRANCHES } from "@lib/catalog-structure"
import { isDemoCommerceLabel } from "@lib/demo-guards"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

export default async function Footer() {
  const productCategories = await listCategories()
  const rootCategories =
    productCategories
      ?.filter(
        (category) =>
          !category.parent_category && !isDemoCommerceLabel(category.name)
      )
      .slice(0, 6) ?? []

  return (
    <footer className="mt-20 w-full border-t border-stone-200 bg-stone-950 text-stone-100">
      <div className="content-container flex w-full flex-col">
        <div className="grid gap-12 py-20 md:grid-cols-[1.2fr_1fr_1fr_1fr_1fr]">
          <div>
            <LocalizedClientLink
              href="/"
              className="inline-flex flex-col"
            >
              <span className="font-serif text-3xl uppercase tracking-[0.22em]">
                Двери
              </span>
              <span className="text-xs uppercase tracking-[0.34em] text-stone-400">
                салон и монтаж
              </span>
            </LocalizedClientLink>
            <Text className="mt-6 max-w-sm text-sm leading-7 text-stone-300">
              Подбор входных и межкомнатных дверей, комплектующих и монтажа под
              один договор и одного ответственного менеджера.
            </Text>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-stone-400">
              Навигация
            </p>
            <ul className="grid gap-3 text-sm text-stone-300">
              {MAIN_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <LocalizedClientLink href={link.href} className="hover:text-white">
                    {link.label}
                  </LocalizedClientLink>
                </li>
              ))}
              <li>
                <LocalizedClientLink href="/request" className="hover:text-white">
                  Заявка на подбор
                </LocalizedClientLink>
              </li>
            </ul>
          </div>
          {!!rootCategories.length && (
            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-stone-400">
                Каталог
              </p>
              <ul className="grid gap-3 text-sm text-stone-300" data-testid="footer-categories">
                {rootCategories.map((category) => (
                  <li key={category.id}>
                    <LocalizedClientLink
                      href={`/categories/${category.handle}`}
                      className="hover:text-white"
                    >
                      {category.name}
                    </LocalizedClientLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-stone-400">
              Бренды
            </p>
            <ul className="grid gap-3 text-sm text-stone-300">
              {CATALOG_BRANCHES.map((branch) => (
                <li key={branch.slug}>
                  <LocalizedClientLink
                    href={`/catalog/${branch.slug}`}
                    className="hover:text-white"
                  >
                    {branch.shortTitle}
                  </LocalizedClientLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-stone-400">
              Контакты
            </p>
            <div className="grid gap-3 text-sm text-stone-300">
              <a href={COMPANY_INFO.phoneHref} className="hover:text-white">
                {COMPANY_INFO.phone}
              </a>
              <span>{COMPANY_INFO.address}</span>
              <span>{COMPANY_INFO.scheduleWeekdays}</span>
              <span>{COMPANY_INFO.scheduleWeekend}</span>
              <a href={COMPANY_INFO.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        <div className="mb-10 flex w-full flex-col justify-between gap-3 border-t border-stone-800 pt-6 text-stone-500 md:flex-row">
          <Text className="txt-compact-small text-stone-500">
            © {new Date().getFullYear()} {COMPANY_INFO.name}. Стоимость товаров
            на сайте не является публичной офертой.
          </Text>
          <Text className="txt-compact-small text-stone-500">
            Подбор, замер и комплектование заказа подтверждаются менеджером.
          </Text>
        </div>
      </div>
    </footer>
  )
}
