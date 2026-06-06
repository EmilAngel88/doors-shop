import React from "react"

import UnderlineLink from "@modules/common/components/interactive-link"

import AccountNav from "../components/account-nav"
import { HttpTypes } from "@medusajs/types"

interface AccountLayoutProps {
  customer: HttpTypes.StoreCustomer | null
  children: React.ReactNode
}

const AccountLayout: React.FC<AccountLayoutProps> = ({
  customer,
  children,
}) => {
  return (
    <div className="flex-1 py-8 small:py-12" data-testid="account-page">
      <div className="content-container mx-auto flex h-full max-w-6xl flex-col gap-y-8">
        <div className="rounded-[28px] border border-black/5 bg-white/95 shadow-[0_24px_70px_rgba(76,52,35,0.08)]">
          <div className="border-b border-black/5 px-6 py-6 small:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#8b6f5a]">
              Кабинет клиента
            </p>
            <div className="mt-3 flex flex-col gap-y-2 small:flex-row small:items-end small:justify-between">
              <div>
                <h1 className="text-2xl-semi text-ui-fg-base">
                  Заказы, адреса и связь по объекту
                </h1>
                <p className="mt-2 max-w-2xl text-base-regular text-ui-fg-subtle">
                  Здесь удобно хранить телефон, адрес замера или доставки и
                  следить за оформленными заявками.
                </p>
              </div>
              {customer?.phone && (
                <div className="rounded-2xl bg-[#f4ece2] px-4 py-3 text-sm text-[#5f4637]">
                  Основной номер:{" "}
                  <span className="font-semibold">{customer.phone}</span>
                </div>
              )}
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8 px-6 py-8 small:grid-cols-[260px_1fr] small:px-8">
            <div>{customer && <AccountNav customer={customer} />}</div>
            <div className="flex-1">{children}</div>
          </div>
        </div>
        <div className="flex flex-col justify-between gap-8 rounded-[28px] border border-black/5 bg-[linear-gradient(135deg,#fcf7f1_0%,#f1e1d2_100%)] px-6 py-6 small:flex-row small:items-end small:px-8">
          <div>
            <h3 className="mb-3 text-xl-semi">Нужна помощь по заявке?</h3>
            <span className="txt-medium text-ui-fg-subtle">
              Если нужно уточнить размер проёма, монтаж, подъём или сроки
              поставки, переходите в раздел услуг или оставьте заявку на
              подбор.
            </span>
          </div>
          <div className="flex flex-col items-start gap-y-3 small:items-end">
            <UnderlineLink href="/services">Услуги и поддержка</UnderlineLink>
            <UnderlineLink href="/request">Подбор с менеджером</UnderlineLink>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AccountLayout
