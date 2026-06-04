import {
  COMPANY_INFO,
  DOOR_BENEFITS,
  SHOWROOM_REASONS,
  WORKFLOW_STEPS,
} from "@lib/door-shop"
import LeadForm from "@modules/site/components/lead-form"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

const Hero = () => {
  return (
    <section className="overflow-hidden border-b border-stone-200 bg-[radial-gradient(circle_at_top_left,_rgba(180,143,94,0.20),_transparent_36%),linear-gradient(180deg,_#f8f5f0_0%,_#efe7dd_100%)]">
      <div className="content-container grid gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:py-20">
        <div>
          <div className="inline-flex rounded-full border border-stone-300 bg-white/70 px-4 py-2 text-xs uppercase tracking-[0.25em] text-stone-600">
            Двери, замер и монтаж под ключ
          </div>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl leading-tight text-stone-950 md:text-7xl">
            Подберём двери под ваш проём, интерьер и бюджет, а затем доведём
            заказ до установки.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-stone-700 md:text-lg">
            Входные и межкомнатные двери, комплектующие, нестандартные размеры,
            замер, доставка и монтаж в одном маршруте с одним ответственным
            менеджером.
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
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-[24px] border border-white/80 bg-white/80 px-5 py-5 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
              <p className="text-xs uppercase tracking-[0.18em] text-stone-400">
                Направления
              </p>
              <p className="mt-3 font-serif text-3xl text-stone-950">2</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Входные Ferroni и межкомнатные Мои Двери
              </p>
            </div>
            <div className="rounded-[24px] border border-white/80 bg-white/80 px-5 py-5 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
              <p className="text-xs uppercase tracking-[0.18em] text-stone-400">
                Формат заказа
              </p>
              <p className="mt-3 font-serif text-3xl text-stone-950">
                1 смета
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Дверь, фурнитура, доставка и монтаж в одном расчёте
              </p>
            </div>
            <div className="rounded-[24px] border border-white/80 bg-white/80 px-5 py-5 shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
              <p className="text-xs uppercase tracking-[0.18em] text-stone-400">
                Поддержка
              </p>
              <p className="mt-3 font-serif text-3xl text-stone-950">
                1 менеджер
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                От подбора модели до согласования монтажа
              </p>
            </div>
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
        <div className="grid gap-6">
          <div className="rounded-[30px] border border-stone-200 bg-white/85 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.08)] backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-500">
              Почему с нами удобнее
            </p>
            <div className="mt-5 grid gap-4">
              {SHOWROOM_REASONS.map((item, index) => (
                <div
                  key={item.title}
                  className="rounded-[22px] border border-stone-200 bg-stone-50 px-4 py-4"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-stone-400">
                    0{index + 1}
                  </p>
                  <p className="mt-2 text-base font-medium text-stone-900">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-[30px] border border-stone-200 bg-white p-3 shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
            <LeadForm
              type="consultation"
              title="Получить консультацию"
              description="Оставьте контакты. Поможем подобрать дверь, комплектующие и способ монтажа."
            />
          </div>
          <div className="rounded-[30px] bg-stone-950 px-6 py-6 text-white shadow-[0_24px_60px_rgba(15,23,42,0.16)]">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-400">
              Как идёт заказ
            </p>
            <div className="mt-4 grid gap-3">
              {WORKFLOW_STEPS.slice(0, 3).map((step, index) => (
                <div key={step.title} className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-xs font-medium text-stone-950">
                    0{index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">
                      {step.title}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-stone-300">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
