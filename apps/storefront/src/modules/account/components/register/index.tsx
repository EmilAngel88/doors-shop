"use client"

import { useActionState } from "react"
import Input from "@modules/common/components/input"
import { LOGIN_VIEW } from "@modules/account/templates/login-template"
import ErrorMessage from "@modules/checkout/components/error-message"
import { SubmitButton } from "@modules/checkout/components/submit-button"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { signup } from "@lib/data/customer"

type Props = {
  setCurrentView: (view: LOGIN_VIEW) => void
}

const Register = ({ setCurrentView }: Props) => {
  const [message, formAction] = useActionState(signup as (state: string | null, formData: FormData) => Promise<string | null>, null as string | null)

  return (
    <div
      className="max-w-sm flex flex-col items-center"
      data-testid="register-page"
    >
      <h1 className="text-large-semi uppercase mb-6">Создать аккаунт</h1>
      <p className="text-center text-base-regular text-ui-fg-base mb-4">
        Укажите номер телефона и пароль, чтобы отслеживать заказы, адреса и
        заявки на комплектацию.
      </p>
      <form className="w-full flex flex-col" action={formAction}>
        <div className="flex flex-col w-full gap-y-2">
          <Input
            label="Телефон"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            data-testid="phone-input"
          />
          <Input
            label="Пароль"
            name="password"
            required
            type="password"
            autoComplete="new-password"
            data-testid="password-input"
          />
        </div>
        <ErrorMessage error={message} data-testid="register-error" />
        <span className="text-center text-ui-fg-base text-small-regular mt-6">
          Создавая аккаунт, вы соглашаетесь с{" "}
          <LocalizedClientLink
            href="/content/privacy-policy"
            className="underline"
          >
            Политикой конфиденциальности
          </LocalizedClientLink>{" "}
          и{" "}
          <LocalizedClientLink
            href="/content/terms-of-use"
            className="underline"
          >
            условиями использования
          </LocalizedClientLink>
          .
        </span>
        <SubmitButton className="w-full mt-6" data-testid="register-button">
          Создать аккаунт
        </SubmitButton>
      </form>
      <span className="text-center text-ui-fg-base text-small-regular mt-6">
        Уже есть аккаунт?{" "}
        <button
          onClick={() => setCurrentView(LOGIN_VIEW.SIGN_IN)}
          className="underline"
        >
          Войти
        </button>
        .
      </span>
    </div>
  )
}

export default Register
