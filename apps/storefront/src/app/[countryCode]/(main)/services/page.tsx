import { Metadata } from "next"
import {
  COMPANY_INFO,
  FAQ_ITEMS,
  SERVICE_CARDS,
  SERVICE_GUARANTEES,
  WORKFLOW_STEPS,
} from "@lib/door-shop"
import LeadForm from "@modules/site/components/lead-form"

export const metadata: Metadata = {
  title: "Услуги",
  description:
    "Замер, подбор, нестандартные размеры, доставка и монтаж дверей с сопровождением менеджера.",
}

export default function ServicesPage() {
  return (
    <div className="content-container py-10">
      <section className="door-panel rounded-[36px] bg-[radial-gradient(circle_at_top_left,_rgba(148,103,67,0.18),_transparent_38%),linear-gradient(180deg,_#faf4ed_0%,_#ecdccc_100%)] px-8 py-10 lg:px-12">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--door-muted)]">
          Сервис и сопровождение
        </p>
        <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-tight text-stone-950">
          Продаём не просто дверь, а готовое решение под проём, интерьер и монтаж.
        </h1>
        <p className="mt-6 max-w-3xl text-base leading-8 text-stone-700">
          Для дверного магазина важна не только витрина, но и качественная
          сервисная часть. Здесь собраны основные услуги, вокруг которых
          строится реальный заказ: от замера до установки.
        </p>
      </section>

      <section className="mt-12">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
            Основные услуги
          </p>
          <h2 className="mt-3 font-serif text-4xl text-stone-950">
            Что входит в рабочий сценарий магазина
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {SERVICE_CARDS.map((service) => (
            <article
              key={service.slug}
            className="door-card rounded-[28px] p-7"
          >
              <p className="text-xs uppercase tracking-[0.24em] text-[var(--door-muted)]">
                {service.label}
              </p>
              <h3 className="mt-4 font-serif text-3xl text-stone-950">
                {service.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                {service.description}
              </p>
              <ul className="mt-6 grid gap-3 text-sm leading-7 text-stone-700">
                {service.bullets.map((bullet) => (
                  <li key={bullet} className="door-card-muted rounded-2xl px-4 py-3">
                    {bullet}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="door-card rounded-[32px] p-8">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--door-muted)]">
            Как работаем
          </p>
          <h2 className="mt-3 font-serif text-4xl text-stone-950">
            Маршрут заказа от первого звонка до установки
          </h2>
          <div className="mt-8 grid gap-5">
            {WORKFLOW_STEPS.map((step) => (
              <div
                key={step.title}
                className="door-card-muted grid gap-4 rounded-[24px] px-5 py-5"
              >
                <div>
                  <h3 className="font-serif text-2xl text-stone-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-6">
          <LeadForm
            type="measurement"
            title="Заказать замер"
            description="Оставьте контакты. Согласуем адрес, тип дверей и удобное окно для выезда."
          />
          <div className="door-dark-panel rounded-[32px] p-8 text-white">
            <p className="text-xs uppercase tracking-[0.24em] text-stone-300">
              Контакты сервиса
            </p>
            <div className="mt-5 grid gap-3 text-sm leading-7 text-stone-300">
              <a href={COMPANY_INFO.phoneHref} className="text-white">
                {COMPANY_INFO.phone}
              </a>
              <span>{COMPANY_INFO.address}</span>
              <span>{COMPANY_INFO.scheduleWeekdays}</span>
              <span>{COMPANY_INFO.scheduleWeekend}</span>
            </div>
          </div>
        </div>
      </section>
      <section className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="door-dark-panel rounded-[32px] p-8 text-white">
          <p className="text-xs uppercase tracking-[0.24em] text-stone-300">
            Что фиксируем заранее
          </p>
          <div className="mt-5 grid gap-3">
            {SERVICE_GUARANTEES.map((item) => (
              <div key={item} className="rounded-2xl bg-white/8 px-4 py-4 text-sm leading-7 text-stone-100">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="door-card rounded-[32px] p-8">
          <p className="text-xs uppercase tracking-[0.24em] text-[var(--door-muted)]">
            FAQ по сервису
          </p>
          <div className="mt-5 grid gap-4">
            {FAQ_ITEMS.slice(0, 3).map((item) => (
              <div
                key={item.question}
                className="door-card-muted rounded-2xl px-4 py-4"
              >
                <h3 className="font-serif text-2xl text-stone-950">
                  {item.question}
                </h3>
                <p className="mt-3 text-sm leading-7 text-stone-600">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
