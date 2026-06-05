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
      <div className="content-container grid gap-6 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start lg:gap-10 lg:py-20">
        <div>
          <div className="inline-flex rounded-full border border-[var(--door-line)] bg-white/80 px-4 py-2 text-xs uppercase tracking-[0.25em] text-[var(--door-muted)]">
            Двери, замер и монтаж под ключ
          </div>
          <h1 className="mt-5 max-w-4xl font-serif text-4xl leading-tight text-stone-950 sm:text-5xl md:text-7xl">
            Подберём двери под ваш проём, интерьер и бюджет, а затем доведём
            заказ до установки.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-stone-700 sm:text-base sm:leading-8 md:text-lg">
            Входные и межкомнатные двери, комплектующие, нестандартные размеры,
            замер, доставка и монтаж в одном маршруте с одним ответственным
            менеджером.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
            <LocalizedClientLink
              href="/store"
              className="rounded-full bg-[var(--door-dark-bottom)] px-6 py-3 text-center text-sm font-medium text-white transition-colors hover:bg-[var(--door-dark-top)] sm:px-7"
            >
              Перейти в каталог
            </LocalizedClientLink>
            <LocalizedClientLink
              href="/contacts#measurement"
              className="rounded-full border border-[var(--door-line)] bg-white/70 px-6 py-3 text-center text-sm font-medium text-[var(--door-ink)] transition-colors hover:border-[var(--door-accent)] hover:bg-white sm:px-7"
            >
              Заказать бесплатный замер
            </LocalizedClientLink>
          </div>
          <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4 md:grid-cols-3">
            <div className="door-card rounded-[20px] px-4 py-4 sm:rounded-[24px] sm:px-5 sm:py-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--door-muted)]">
                Направления
              </p>
              <p className="mt-2 font-serif text-2xl text-stone-950 sm:mt-3 sm:text-3xl">2</p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Входные Ferroni и межкомнатные Мои Двери
              </p>
            </div>
            <div className="door-card rounded-[20px] px-4 py-4 sm:rounded-[24px] sm:px-5 sm:py-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--door-muted)]">
                Формат заказа
              </p>
              <p className="mt-2 font-serif text-2xl text-stone-950 sm:mt-3 sm:text-3xl">
                1 смета
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                Дверь, фурнитура, доставка и монтаж в одном расчёте
              </p>
            </div>
            <div className="door-card rounded-[20px] px-4 py-4 sm:rounded-[24px] sm:px-5 sm:py-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--door-muted)]">
                Поддержка
              </p>
              <p className="mt-2 font-serif text-2xl text-stone-950 sm:mt-3 sm:text-3xl">
                1 менеджер
              </p>
              <p className="mt-2 text-sm leading-6 text-stone-600">
                От подбора модели до согласования монтажа
              </p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 text-sm text-stone-700 sm:mt-8 md:grid-cols-2">
            {DOOR_BENEFITS.slice(0, 3).map((benefit) => (
              <div
                key={benefit}
                className="door-card rounded-2xl px-4 py-4"
              >
                {benefit}
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-col gap-2 text-sm text-stone-600 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
            <a href={COMPANY_INFO.phoneHref} className="font-medium text-stone-950">
              {COMPANY_INFO.phone}
            </a>
            <span>{COMPANY_INFO.scheduleWeekdays}</span>
            <span>{COMPANY_INFO.address}</span>
          </div>
        </div>
        <div className="grid gap-4 sm:gap-6">
          <div className="door-card rounded-[24px] p-5 backdrop-blur-sm sm:rounded-[30px] sm:p-6">
            <p className="text-xs uppercase tracking-[0.24em] text-[var(--door-muted)]">
              Почему с нами удобнее
            </p>
            <div className="mt-4 grid gap-3 sm:mt-5 sm:gap-4">
              {SHOWROOM_REASONS.slice(0, 2).map((item) => (
                <div
                  key={item.title}
                  className="door-card-muted rounded-[18px] px-4 py-4 sm:rounded-[22px]"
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
          <div className="door-card rounded-[24px] p-3 sm:rounded-[30px]">
            <LeadForm
              type="consultation"
              title="Получить консультацию"
              description="Оставьте контакты. Поможем подобрать дверь, комплектующие и способ монтажа."
            />
          </div>
          <div className="door-dark-panel rounded-[24px] px-5 py-5 text-white sm:rounded-[30px] sm:px-6 sm:py-6">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-300">
              Как идёт заказ
            </p>
            <div className="mt-4 grid gap-3">
              {WORKFLOW_STEPS.slice(0, 2).map((step) => (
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
