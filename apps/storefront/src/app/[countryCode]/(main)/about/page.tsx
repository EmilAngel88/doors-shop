import { Metadata } from "next"
import {
  COMPANY_INFO,
  DOOR_BENEFITS,
  FAQ_ITEMS,
  SHOWROOM_REASONS,
} from "@lib/door-shop"
import LeadForm from "@modules/site/components/lead-form"

export const metadata: Metadata = {
  title: "О компании",
  description: "Подбор, комплектация и продажа дверей с услугой замера и монтажа.",
}

export default function AboutPage() {
  return (
    <div className="content-container py-10">
      <section className="grid gap-8 rounded-[36px] border border-stone-200 bg-white px-8 py-10 shadow-[0_24px_60px_rgba(15,23,42,0.06)] lg:grid-cols-[1.2fr_0.8fr] lg:px-12">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
            О компании
          </p>
          <h1 className="mt-4 font-serif text-5xl leading-tight text-stone-950">
            Магазин дверей с фокусом на подбор комплектации, а не только на
            цену в карточке.
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-stone-600">
            Проект ориентирован на сценарий, где клиенту нужны не просто
            полотна, а готовое решение: дверь, коробка, наличники, фурнитура,
            доборы, замер и понятный монтажный процесс.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {DOOR_BENEFITS.map((benefit) => (
              <div
                key={benefit}
                className="rounded-[24px] border border-stone-200 bg-stone-50 px-5 py-5 text-sm leading-7 text-stone-700"
              >
                {benefit}
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] bg-stone-950 p-8 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-400">
            Контактный центр
          </p>
          <div className="mt-6 grid gap-4 text-sm leading-7 text-stone-200">
            <a href={COMPANY_INFO.phoneHref} className="text-xl font-medium text-white">
              {COMPANY_INFO.phone}
            </a>
            <span>{COMPANY_INFO.address}</span>
            <span>{COMPANY_INFO.scheduleWeekdays}</span>
            <span>{COMPANY_INFO.scheduleWeekend}</span>
            <span>{COMPANY_INFO.email}</span>
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-[1fr_0.95fr]">
        <div className="rounded-[36px] border border-stone-200 bg-white px-8 py-10 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
          <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
            Как мы работаем
          </p>
          <div className="mt-6 grid gap-6">
            <div>
              <h2 className="text-2xl text-stone-950">1. Уточняем задачу</h2>
              <p className="mt-2 text-sm leading-7 text-stone-600">
                Определяем тип двери, стиль интерьера, бюджет и сроки.
              </p>
            </div>
            <div>
              <h2 className="text-2xl text-stone-950">2. Фиксируем размеры</h2>
              <p className="mt-2 text-sm leading-7 text-stone-600">
                Замер помогает исключить ошибки при заказе коробки, доборов и
                открывания.
              </p>
            </div>
            <div>
              <h2 className="text-2xl text-stone-950">3. Согласовываем комплект</h2>
              <p className="mt-2 text-sm leading-7 text-stone-600">
                Собираем дверь, фурнитуру, монтаж и доставку в один сценарий.
              </p>
            </div>
          </div>
        </div>
        <LeadForm
          type="consultation"
          title="Обсудить проект"
          description="Оставьте контакты. Подскажем, как лучше собрать заказ под квартиру, дом или коммерческий объект."
        />
      </section>
      <section className="mt-12 grid gap-6 lg:grid-cols-3">
        {SHOWROOM_REASONS.map((item) => (
          <div
            key={item.title}
            className="rounded-[28px] border border-stone-200 bg-white p-7 shadow-[0_24px_60px_rgba(15,23,42,0.06)]"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
              Подход
            </p>
            <h2 className="mt-4 font-serif text-3xl text-stone-950">
              {item.title}
            </h2>
            <p className="mt-4 text-sm leading-7 text-stone-600">{item.text}</p>
          </div>
        ))}
      </section>
      <section className="mt-12 rounded-[36px] border border-stone-200 bg-white px-8 py-10 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
          Частые вопросы
        </p>
        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {FAQ_ITEMS.map((item) => (
            <div
              key={item.question}
              className="rounded-[24px] border border-stone-200 bg-stone-50 px-5 py-5"
            >
              <h2 className="font-serif text-2xl text-stone-950">
                {item.question}
              </h2>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {item.answer}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
