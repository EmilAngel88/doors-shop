import { HttpTypes } from "@medusajs/types"
import { Text } from "@modules/common/components/ui"

type OrderDetailsProps = {
  order: HttpTypes.StoreOrder
  showStatus?: boolean
}

const OrderDetails = ({ order, showStatus }: OrderDetailsProps) => {
  const metadata = ((order.metadata || {}) as Record<string, unknown>) || {}
  const projectNote = String(metadata.project_note || "").trim()
  const requestedServices = [
    metadata.needs_measurement ? "Замер" : null,
    metadata.needs_installation ? "Монтаж" : null,
    metadata.needs_lifting ? "Подъём и занос" : null,
  ].filter(Boolean) as string[]

  const formatStatus = (str: string) => {
    const formatted = str.split("_").join(" ")

    return formatted.slice(0, 1).toUpperCase() + formatted.slice(1)
  }

  const formatDate = (value: string | Date) =>
    new Date(value).toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })

  return (
    <div className="rounded-[24px] border border-[#eadbc9] bg-[linear-gradient(135deg,#fcf7f1_0%,#f4e7da_100%)] px-5 py-5">
      <Text className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8b6f5a]">
        Заявка принята
      </Text>
      <Text className="mt-3 text-base-regular leading-7 text-ui-fg-base">
        Подтверждение и дальнейшие шаги отправлены на{" "}
        <span
          className="font-semibold text-ui-fg-base"
          data-testid="order-email"
        >
          {order.email}
        </span>
        . Менеджер свяжется с вами для уточнения комплектации, размеров
        проёма, доставки и монтажа.
      </Text>
      <div className="mt-5 grid gap-4 small:grid-cols-3">
        <div className="rounded-2xl bg-white/70 px-4 py-4">
          <Text className="text-xs uppercase tracking-[0.16em] text-[#8b6f5a]">
            Номер заявки
          </Text>
          <Text className="mt-2 text-lg font-semibold text-ui-fg-base">
            <span data-testid="order-id">#{order.display_id}</span>
          </Text>
        </div>
        <div className="rounded-2xl bg-white/70 px-4 py-4">
          <Text className="text-xs uppercase tracking-[0.16em] text-[#8b6f5a]">
            Дата оформления
          </Text>
          <Text className="mt-2 text-lg font-semibold text-ui-fg-base" data-testid="order-date">
            {formatDate(order.created_at)}
          </Text>
        </div>
        <div className="rounded-2xl bg-white/70 px-4 py-4">
          <Text className="text-xs uppercase tracking-[0.16em] text-[#8b6f5a]">
            Что дальше
          </Text>
          <Text className="mt-2 text-sm leading-6 text-ui-fg-subtle">
            Уточним состав комплекта, адрес объекта и итоговую смету.
          </Text>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2 text-compact-small">
        {showStatus && (
          <>
            <Text className="rounded-full bg-white px-3 py-2 text-ui-fg-base">
              Статус заявки:{" "}
              <span className="text-ui-fg-subtle" data-testid="order-status">
                {formatStatus(order.fulfillment_status)}
              </span>
            </Text>
            <Text className="rounded-full bg-white px-3 py-2 text-ui-fg-base">
              Статус оплаты:{" "}
              <span
                className="text-ui-fg-subtle"
                data-testid="order-payment-status"
              >
                {formatStatus(order.payment_status)}
              </span>
            </Text>
          </>
        )}
        {!!requestedServices.length && (
          <div className="flex flex-wrap gap-2">
            {requestedServices.map((service) => (
              <Text key={service} className="rounded-full bg-white px-3 py-2 text-ui-fg-base">
                {service}
              </Text>
            ))}
          </div>
        )}
      </div>
      {projectNote && (
        <div className="mt-5 rounded-2xl border border-white/70 bg-white/60 px-4 py-4">
          <Text className="text-xs uppercase tracking-[0.16em] text-[#8b6f5a]">
            Комментарий по объекту
          </Text>
          <Text className="mt-2 whitespace-pre-line text-sm leading-6 text-ui-fg-subtle">
            {projectNote}
          </Text>
        </div>
      )}
    </div>
  )
}

export default OrderDetails
