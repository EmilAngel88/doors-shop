import { COMPANY_INFO, DOOR_BENEFITS } from "@lib/door-shop"
import LeadForm from "@modules/site/components/lead-form"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
const Hero = () => {
  return (
    <section className="overflow-hidden border-b border-stone-200 bg-[radial-gradient(circle_at_top_left,_rgba(180,143,94,0.20),_transparent_36%),linear-gradient(180deg,_#f8f5f0_0%,_#efe7dd_100%)]">
      <div className="content-container grid gap-10 py-14 lg:grid-cols-[1.3fr_0.9fr] lg:items-center lg:py-20">
        <div>
          <div className="inline-flex rounded-full border border-stone-300 bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.25em] text-stone-600">
            Входные и межкомнатные двери
          </div>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-tight text-stone-950 md:text-7xl">
            Подберём двери, комплектующие и монтаж под ваш проект.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-stone-700 md:text-lg">
            Витрина каталога, подбор под интерьер, изготовление нестандартных
            размеров, замер и сопровождение заказа менеджером до установки.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <LocalizedClientLink
              href="/store"
              className="rounded-full bg-stone-950 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-800"
            >
              Перейти в каталог
            </LocalizedClientLink>
            <LocalizedClientLink
              href="/contacts#measurement"
              className="rounded-full border border-stone-300 px-7 py-3 text-sm font-medium text-stone-900 transition-colors hover:border-stone-950 hover:bg-white"
            >
              Заказать бесплатный замер
            </LocalizedClientLink>
          </div>
          <div className="mt-10 grid gap-3 text-sm text-stone-700 md:grid-cols-2">
            {DOOR_BENEFITS.map((benefit) => (
              <div
                key={benefit}
                className="rounded-2xl border border-white/80 bg-white/70 px-4 py-4 shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
              >
                {benefit}
              </div>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-stone-600">
            <a href={COMPANY_INFO.phoneHref} className="font-medium text-stone-950">
              {COMPANY_INFO.phone}
            </a>
            <span>{COMPANY_INFO.scheduleWeekdays}</span>
            <span>{COMPANY_INFO.address}</span>
          </div>
        </div>
        <LeadForm
          type="consultation"
          title="Получить консультацию"
          description="Оставьте контакты. Поможем подобрать дверь, комплектующие и способ монтажа."
        />
      </div>
    </section>
  )
}

export default Hero
