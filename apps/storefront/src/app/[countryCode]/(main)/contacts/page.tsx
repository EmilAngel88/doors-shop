import { Metadata } from "next"
import { COMPANY_INFO, CONTACT_SCENARIOS } from "@lib/door-shop"
import LeadForm from "@modules/site/components/lead-form"

export const metadata: Metadata = {
  title: "Контакты",
  description: "Контакты салона дверей, консультация, замер и обратный звонок.",
}

export default function ContactsPage() {
  return (
    <div className="content-container py-10">
      <section className="rounded-[36px] border border-stone-200 bg-white px-8 py-10 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
          Контакты
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight text-stone-950">
          Свяжитесь с менеджером, чтобы согласовать замер, заказ или
          комплектацию.
        </h1>
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-[24px] bg-stone-50 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
              Телефон
            </p>
            <a href={COMPANY_INFO.phoneHref} className="mt-4 block text-xl text-stone-950">
              {COMPANY_INFO.phone}
            </a>
          </div>
          <div className="rounded-[24px] bg-stone-50 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
              Адрес
            </p>
            <p className="mt-4 text-sm leading-7 text-stone-700">
              {COMPANY_INFO.address}
            </p>
          </div>
          <div className="rounded-[24px] bg-stone-50 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
              График
            </p>
            <p className="mt-4 text-sm leading-7 text-stone-700">
              {COMPANY_INFO.scheduleWeekdays}
              <br />
              {COMPANY_INFO.scheduleWeekend}
            </p>
          </div>
          <div className="rounded-[24px] bg-stone-50 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-stone-400">
              Мессенджеры
            </p>
            <div className="mt-4 grid gap-2 text-sm text-stone-700">
              <a href={COMPANY_INFO.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a href={COMPANY_INFO.telegramHref} target="_blank" rel="noreferrer">
                Telegram
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 grid gap-8 lg:grid-cols-2">
        <div id="callback">
          <LeadForm
            type="callback"
            title="Заказать звонок"
            description="Оставьте имя и телефон. Менеджер перезвонит и поможет подобрать решение."
          />
        </div>
        <div id="measurement">
          <LeadForm
            type="measurement"
            title="Заказать замер"
            description="Подойдёт, если нужно проверить проём, открывание и заранее собрать точную комплектацию."
          />
        </div>
      </section>
      <section className="mt-12 rounded-[36px] border border-stone-200 bg-white px-8 py-10 shadow-[0_24px_60px_rgba(15,23,42,0.06)]">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-500">
          Когда лучше писать или звонить
        </p>
        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          {CONTACT_SCENARIOS.map((item) => (
            <div
              key={item.title}
              className="rounded-[24px] border border-stone-200 bg-stone-50 px-5 py-5"
            >
              <h2 className="font-serif text-2xl text-stone-950">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-stone-600">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
