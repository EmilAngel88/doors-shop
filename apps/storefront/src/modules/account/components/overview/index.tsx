import { Container } from "@modules/common/components/ui"

import ChevronDown from "@modules/common/icons/chevron-down"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { convertToLocale } from "@lib/util/money"
import { HttpTypes } from "@medusajs/types"

type OverviewProps = {
  customer: HttpTypes.StoreCustomer | null
  orders: HttpTypes.StoreOrder[] | null
}

const Overview = ({ customer, orders }: OverviewProps) => {
  const orderCount = orders?.length || 0
  const addressCount = customer?.addresses?.length || 0

  return (
    <div data-testid="overview-page-wrapper">
      <div className="hidden small:block">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <span data-testid="welcome-message" data-value={customer?.first_name} className="text-xl-semi">
              Здравствуйте{customer?.first_name ? `, ${customer.first_name}` : ""}
            </span>
            <p className="mt-2 text-base-regular text-ui-fg-subtle">
              Здесь собраны ваши контакты, адреса объекта и оформленные дверные
              заявки.
            </p>
          </div>
          <span className="rounded-2xl bg-[#f4ece2] px-4 py-3 text-sm text-[#5f4637]">
            Телефон для связи:{" "}
            <span
              className="font-semibold"
              data-testid="customer-phone"
              data-value={customer?.phone}
            >
              {customer?.phone}
            </span>
          </span>
        </div>
        <div className="flex flex-col border-t border-gray-200 py-8">
          <div className="flex flex-col gap-y-4 h-full col-span-1 row-span-2 flex-1">
            <div className="mb-6 grid gap-4 small:grid-cols-3">
              <div className="rounded-[24px] border border-black/5 bg-[#fcf8f3] p-5">
                <h3 className="text-large-semi">Контакты</h3>
                <div className="mt-4 flex items-end gap-x-2">
                  <span
                    className="text-3xl-semi leading-none"
                    data-testid="customer-profile-completion"
                    data-value={getProfileCompletion(customer)}
                  >
                    {getProfileCompletion(customer)}%
                  </span>
                  <span className="uppercase text-base-regular text-ui-fg-subtle">
                    Готово
                  </span>
                </div>
                <p className="mt-4 text-sm text-ui-fg-subtle">
                  Имя, телефон и адрес для связи с менеджером по заказу.
                </p>
              </div>

              <div className="rounded-[24px] border border-black/5 bg-[#fcf8f3] p-5">
                <h3 className="text-large-semi">Адреса объекта</h3>
                <div className="mt-4 flex items-end gap-x-2">
                  <span
                    className="text-3xl-semi leading-none"
                    data-testid="addresses-count"
                    data-value={addressCount}
                  >
                    {addressCount}
                  </span>
                  <span className="uppercase text-base-regular text-ui-fg-subtle">
                    Сохранено
                  </span>
                </div>
                <p className="mt-4 text-sm text-ui-fg-subtle">
                  Адреса для замера, доставки, заноса и монтажа.
                </p>
              </div>

              <div className="rounded-[24px] border border-black/5 bg-[#fcf8f3] p-5">
                <h3 className="text-large-semi">Заявки и заказы</h3>
                <div className="mt-4 flex items-end gap-x-2">
                  <span className="text-3xl-semi leading-none">{orderCount}</span>
                  <span className="uppercase text-base-regular text-ui-fg-subtle">
                    Всего
                  </span>
                </div>
                <p className="mt-4 text-sm text-ui-fg-subtle">
                  История оформленных заказов и привязанных заявок.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-y-4">
              <div className="flex items-center gap-x-2">
                <h3 className="text-large-semi">Последние заявки и заказы</h3>
              </div>
              <ul
                className="flex flex-col gap-y-4"
                data-testid="orders-wrapper"
              >
                {orders && orders.length > 0 ? (
                  orders.slice(0, 5).map((order) => {
                    return (
                      <li
                        key={order.id}
                        data-testid="order-wrapper"
                        data-value={order.id}
                      >
                        <LocalizedClientLink
                          href={`/account/orders/details/${order.id}`}
                        >
                          <Container className="flex items-center justify-between bg-[#fcf8f3] p-4">
                            <div className="grid grid-cols-3 grid-rows-2 text-small-regular gap-x-4 flex-1">
                              <span className="font-semibold">Дата</span>
                              <span className="font-semibold">Номер</span>
                              <span className="font-semibold">Смета</span>
                              <span data-testid="order-created-date">
                                {new Date(order.created_at).toLocaleDateString(
                                  "ru-RU"
                                )}
                              </span>
                              <span
                                data-testid="order-id"
                                data-value={order.display_id}
                              >
                                #{order.display_id}
                              </span>
                              <span data-testid="order-amount">
                                {convertToLocale({
                                  amount: order.total,
                                  currency_code: order.currency_code,
                                })}
                              </span>
                            </div>
                            <button
                              className="flex items-center justify-between"
                              data-testid="open-order-button"
                            >
                              <span className="sr-only">
                                Открыть заявку #{order.display_id}
                              </span>
                              <ChevronDown className="-rotate-90" />
                            </button>
                          </Container>
                        </LocalizedClientLink>
                      </li>
                    )
                  })
                ) : (
                  <span data-testid="no-orders-message">
                    Пока нет оформленных заявок
                  </span>
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const getProfileCompletion = (customer: HttpTypes.StoreCustomer | null) => {
  let count = 0

  if (!customer) {
    return 0
  }

  if (customer.first_name && customer.last_name) {
    count++
  }

  if (customer.phone) {
    count++
  }

  const billingAddress = customer.addresses?.find(
    (addr) => addr.is_default_billing
  )

  if (billingAddress) {
    count++
  }

  return (count / 3) * 100
}

export default Overview
