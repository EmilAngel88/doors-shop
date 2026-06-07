import { Metadata } from "next"

import ProfilePhone from "@modules/account/components/profile-phone"
import ProfileBillingAddress from "@modules/account/components/profile-billing-address"
import ProfileName from "@modules/account/components/profile-name"
import ProfilePassword from "@modules/account/components/profile-password"
import { notFound } from "next/navigation"
import { listRegions } from "@lib/data/regions"
import { retrieveCustomer } from "@lib/data/customer"
import { getTemporarySignupPassword } from "@lib/data/cookies"

export const metadata: Metadata = {
  title: "Контакты",
  description: "Имя, телефон и адрес для связи по заявкам и заказам.",
}

export default async function Profile(props: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const searchParams = (await props.searchParams) || {}
  const customer = await retrieveCustomer()
  const regions = await listRegions()
  const temporarySignupPassword = await getTemporarySignupPassword()
  const requiresPasswordSetup =
    Boolean(temporarySignupPassword) || searchParams["setup-password"] === "1"

  if (!customer || !regions) {
    notFound()
  }

  return (
    <div className="w-full" data-testid="profile-page-wrapper">
      <div className="mb-8 flex flex-col gap-y-4">
        <h1 className="text-2xl-semi">Контакты</h1>
        <p className="text-base-regular">
          Здесь можно обновить имя, телефон и адрес, который менеджер будет
          использовать для связи по замеру, доставке и монтажу.
        </p>
        {requiresPasswordSetup && (
          <div className="rounded-[24px] border border-[#eadbc9] bg-[linear-gradient(135deg,#fcf7f1_0%,#f4e7da_100%)] px-4 py-4 text-sm leading-7 text-stone-700">
            Аккаунт создан по номеру телефона. Сейчас задайте пароль, чтобы
            потом входить в кабинет по телефону и паролю.
          </div>
        )}
      </div>
      <div className="flex flex-col gap-y-8 w-full">
        <ProfileName customer={customer} />
        <Divider />
        <ProfilePhone customer={customer} />
        <Divider />
        <ProfilePassword
          customer={customer}
          requiresCurrentPassword={!requiresPasswordSetup}
        />
        <Divider />
        <ProfileBillingAddress customer={customer} regions={regions} />
      </div>
    </div>
  )
}

const Divider = () => {
  return <div className="w-full h-px bg-gray-200" />
}
