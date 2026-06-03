import { Metadata } from "next"
import RequestSelectionPanel from "@modules/site/components/request-selection-panel"

export const metadata: Metadata = {
  title: "Заявка на подбор дверей",
  description:
    "Соберите подборку моделей и отправьте менеджеру заявку на расчёт, замер и комплектацию.",
}

export default function RequestPage() {
  return (
    <div className="content-container py-10">
      <RequestSelectionPanel />
    </div>
  )
}
