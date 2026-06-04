import { isEmpty } from "./isEmpty"

type ConvertToLocaleParams = {
  amount: number
  currency_code: string
  minimumFractionDigits?: number
  maximumFractionDigits?: number
  locale?: string
}

export const convertToLocale = ({
  amount,
  currency_code,
  minimumFractionDigits,
  maximumFractionDigits,
  locale,
}: ConvertToLocaleParams) => {
  const normalizedCurrency = currency_code?.toLowerCase()
  const resolvedLocale = locale ?? (normalizedCurrency === "rub" ? "ru-RU" : "en-US")
  const resolvedMinimumFractionDigits =
    minimumFractionDigits ?? (normalizedCurrency === "rub" ? 0 : undefined)
  const resolvedMaximumFractionDigits =
    maximumFractionDigits ?? (normalizedCurrency === "rub" ? 0 : undefined)

  return currency_code && !isEmpty(currency_code)
    ? new Intl.NumberFormat(resolvedLocale, {
        style: "currency",
        currency: currency_code,
        minimumFractionDigits: resolvedMinimumFractionDigits,
        maximumFractionDigits: resolvedMaximumFractionDigits,
      }).format(amount)
    : amount.toString()
}
