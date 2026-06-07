import { Heading } from "@modules/common/components/ui"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import React from "react"

const Help = () => {
  return (
    <div className="rounded-[24px] border border-[#eadbc9] bg-[linear-gradient(135deg,#fcf7f1_0%,#f4e7da_100%)] px-5 py-5">
      <Heading className="text-base-semi">Нужна помощь по заявке?</Heading>
      <div className="my-3 text-base-regular">
        <ul className="gap-y-2 flex flex-col">
          <li>
            <LocalizedClientLink href="/contacts">Связаться с менеджером</LocalizedClientLink>
          </li>
          <li>
            <LocalizedClientLink href="/services">
              Замер, доставка и монтаж
            </LocalizedClientLink>
          </li>
        </ul>
      </div>
    </div>
  )
}

export default Help
