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
    <section className="overflow-hidden border-b border-[var(--door-line)] bg-[radial-gradient(circle_at_top_left,_rgba(148,103,67,0.24),_transparent_34%),linear-gradient(180deg,_#fbf6ef_0%,_#eedfce_100%)]">
      <div className="content-container grid gap-10 py-14 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:py-20">
        <div>
          <div className="inline-flex rounded-full border border-[var(--door-line)] bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.25em] text-[var(--door-muted)]">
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
              className="rounded-full bg-[var(--door-dark-bottom)] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--door-dark-top)]"
            >
              Перейти в каталог
            </LocalizedClientLink>
            <LocalizedClientLink
              href="/contacts#measurement"
              className="rounded-full border border-[var(--door-line)] bg-white/70 px-7 py-3 text-sm font-medium text-[var(--door-ink)] transition-colors hover:border-[var(--door-accent)] hover:bg-white"
            >
              Заказать бесплатный замер
            </LocalizedClientLink>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="door-card rounded-[24px] px-5 py-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--door-muted)]">
                Направления
              </p>
              <p className="mt-3 font-serif text-3xl text-stone-950">2</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Входные Ferroni и межкомнатные Мои Двери
              </p>
            </div>
            <div className="door-card rounded-[24px] px-5 py-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--door-muted)]">
                Формат заказа
              </p>
              <p className="mt-3 font-serif text-3xl text-stone-950">
                1 смета
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Дверь, фурнитура, доставка и монтаж в одном расчёте
              </p>
            </div>
            <div className="door-card rounded-[24px] px-5 py-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--door-muted)]">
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
                className="door-card rounded-2xl px-4 py-4"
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
          <div className="door-card rounded-[30px] p-6 backdrop-blur-sm">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--door-muted)]">
              Почему с нами удобнее
            </p>
            <div className="mt-5 grid gap-4">
              {SHOWROOM_REASONS.map((item) => (
                <div
                  key={item.title}
                  className="door-card-muted rounded-[22px] px-4 py-4"
                >
                  <p className="text-base font-medium text-stone-900">
                    {item.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="door-card rounded-[30px] p-3">
            <LeadForm
              type="consultation"
              title="Получить консультацию"
              description="Оставьте контакты. Поможем подобрать дверь, комплектующие и способ монтажа."
            />
          </div>
          <div className="door-dark-panel rounded-[30px] px-6 py-6 text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-300">
              Как идёт заказ
            </p>
            <div className="mt-4 grid gap-3">
              {WORKFLOW_STEPS.slice(0, 3).map((step) => (
                <div key={step.title} className="flex items-start gap-3">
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
