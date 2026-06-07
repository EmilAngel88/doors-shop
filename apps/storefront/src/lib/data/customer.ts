"use server"

import { randomUUID } from "crypto"
import { sdk } from "@lib/config"
import medusaError from "@lib/util/medusa-error"
import { HttpTypes } from "@medusajs/types"
import { revalidateTag } from "next/cache"
import { redirect } from "next/navigation"
import {
  getAuthHeaders,
  getAuthToken,
  getCacheOptions,
  getCacheTag,
  getCartId,
  getTemporarySignupPassword,
  removeAuthToken,
  removeCartId,
  removeTemporarySignupPassword,
  setAuthToken,
  setTemporarySignupPassword,
} from "./cookies"
import { canonicalizeCountryCode } from "@lib/storefront-country"

const normalizePhone = (phone: string) => {
  const digits = phone.replace(/\D/g, "")

  if (!digits) {
    return ""
  }

  if (digits.length === 11 && digits.startsWith("8")) {
    return `7${digits.slice(1)}`
  }

  if (digits.length === 10) {
    return `7${digits}`
  }

  return digits
}

const buildPhoneAuthEmail = (phone: string) => {
  const normalized = normalizePhone(phone)

  if (!normalized) {
    return ""
  }

  return `phone-${normalized}@imperiyadoor.local`
}

export const retrieveCustomer =
  async (): Promise<HttpTypes.StoreCustomer | null> => {
    const authHeaders = await getAuthHeaders()

    if (!authHeaders) return null

    const headers = {
      ...authHeaders,
    }

    const next = {
      ...(await getCacheOptions("customers")),
    }

    return await sdk.client
      .fetch<{ customer: HttpTypes.StoreCustomer }>(`/store/customers/me`, {
        method: "GET",
        query: {
          fields: "*orders",
        },
        headers,
        next,
        cache: "force-cache",
      })
      .then(({ customer }) => customer)
      .catch(() => null)
  }

export const updateCustomer = async (body: HttpTypes.StoreUpdateCustomer) => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  const updateRes = await sdk.store.customer
    .update(body, {}, headers)
    .then(({ customer }) => customer)
    .catch(medusaError)

  const cacheTag = await getCacheTag("customers")
  revalidateTag(cacheTag)

  return updateRes
}

export async function signup(_currentState: unknown, formData: FormData) {
  const phone = formData.get("phone") as string
  const countryCode = String(formData.get("country_code") || "ru")
  const normalizedPhone = normalizePhone(phone)
  const authEmail = buildPhoneAuthEmail(phone)
  const temporaryPassword = `door-${normalizedPhone}-${randomUUID()}`

  if (!normalizedPhone) {
    return "Укажите номер телефона."
  }

  const customerForm = {
    email: authEmail,
    first_name: "Клиент",
    last_name: "",
    phone: normalizedPhone,
  }

  try {
    const token = await sdk.auth.register("customer", "emailpass", {
      email: authEmail,
      password: temporaryPassword,
    })

    await setAuthToken(token as string)
    await setTemporarySignupPassword(temporaryPassword)

    const headers = {
      ...(await getAuthHeaders()),
    }

    const { customer: createdCustomer } = await sdk.store.customer.create(
      customerForm,
      {},
      headers
    )

    const loginToken = await sdk.auth.login("customer", "emailpass", {
      email: authEmail,
      password: temporaryPassword,
    })

    await setAuthToken(loginToken as string)

    const customerCacheTag = await getCacheTag("customers")
    revalidateTag(customerCacheTag)

    await transferCart()

    void createdCustomer
    redirect(
      `/${canonicalizeCountryCode(countryCode)}/account/profile?setup-password=1`
    )
  } catch (error) {
    return String(error)
  }
}

export async function login(_currentState: unknown, formData: FormData) {
  const phone = formData.get("phone") as string
  const password = formData.get("password") as string
  const authEmail = buildPhoneAuthEmail(phone)

  if (!authEmail) {
    return "Укажите номер телефона."
  }

  try {
    await sdk.auth
      .login("customer", "emailpass", { email: authEmail, password })
      .then(async (token) => {
        await setAuthToken(token as string)
        const customerCacheTag = await getCacheTag("customers")
        revalidateTag(customerCacheTag)
      })
  } catch (error) {
    return String(error)
  }

  try {
    await transferCart()
  } catch (error) {
    return String(error)
  }
}

export async function updateCustomerPassword(
  _currentState: { success: boolean; error: string | null },
  formData: FormData
) {
  const oldPassword = String(formData.get("old_password") || "").trim()
  const newPassword = String(formData.get("new_password") || "").trim()
  const confirmPassword = String(formData.get("confirm_password") || "").trim()
  const temporaryPassword = await getTemporarySignupPassword()
  const currentPassword = oldPassword || temporaryPassword || ""
  const token = await getAuthToken()

  if (!newPassword) {
    return { success: false, error: "Укажите новый пароль." }
  }

  if (newPassword.length < 8) {
    return {
      success: false,
      error: "Пароль должен содержать не меньше 8 символов.",
    }
  }

  if (newPassword !== confirmPassword) {
    return { success: false, error: "Пароли не совпадают." }
  }

  if (!currentPassword) {
    return {
      success: false,
      error: "Укажите текущий пароль, чтобы задать новый.",
    }
  }

  if (!token) {
    return {
      success: false,
      error: "Сессия истекла. Войдите в аккаунт ещё раз.",
    }
  }

  try {
    await sdk.auth.updateProvider(
      "customer",
      "emailpass",
      {
        old_password: currentPassword,
        new_password: newPassword,
      } as never,
      token
    )

    await removeTemporarySignupPassword()

    return { success: true, error: null }
  } catch (error) {
    return { success: false, error: String(error) }
  }
}

export async function signout(countryCode: string) {
  await sdk.auth.logout()

  await removeAuthToken()

  const customerCacheTag = await getCacheTag("customers")
  revalidateTag(customerCacheTag)

  await removeCartId()

  const cartCacheTag = await getCacheTag("carts")
  revalidateTag(cartCacheTag)

  redirect(`/${canonicalizeCountryCode(countryCode)}/account`)
}

export async function transferCart() {
  const cartId = await getCartId()

  if (!cartId) {
    return
  }

  const headers = await getAuthHeaders()

  await sdk.store.cart.transferCart(cartId, {}, headers)

  const cartCacheTag = await getCacheTag("carts")
  revalidateTag(cartCacheTag)
}

export const addCustomerAddress = async (
  currentState: Record<string, unknown>,
  formData: FormData
): Promise<{ success: boolean; error: string | null }> => {
  const isDefaultBilling = (currentState.isDefaultBilling as boolean) || false
  const isDefaultShipping = (currentState.isDefaultShipping as boolean) || false

  const address = {
    first_name: formData.get("first_name") as string,
    last_name: formData.get("last_name") as string,
    company: formData.get("company") as string,
    address_1: formData.get("address_1") as string,
    address_2: formData.get("address_2") as string,
    city: formData.get("city") as string,
    postal_code: formData.get("postal_code") as string,
    province: formData.get("province") as string,
    country_code: formData.get("country_code") as string,
    phone: formData.get("phone") as string,
    is_default_billing: isDefaultBilling,
    is_default_shipping: isDefaultShipping,
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.store.customer
    .createAddress(address, {}, headers)
    .then(async () => {
      const customerCacheTag = await getCacheTag("customers")
      revalidateTag(customerCacheTag)
      return { success: true, error: null }
    })
    .catch((err) => {
      return { success: false, error: err.toString() }
    })
}

export const deleteCustomerAddress = async (
  addressId: string
): Promise<void> => {
  const headers = {
    ...(await getAuthHeaders()),
  }

  await sdk.store.customer
    .deleteAddress(addressId, headers)
    .then(async () => {
      const customerCacheTag = await getCacheTag("customers")
      revalidateTag(customerCacheTag)
      return { success: true, error: null }
    })
    .catch((err) => {
      return { success: false, error: err.toString() }
    })
}

export const updateCustomerAddress = async (
  currentState: Record<string, unknown>,
  formData: FormData
): Promise<{ success: boolean; error: string | null }> => {
  const addressId =
    (currentState.addressId as string) || (formData.get("addressId") as string)

  if (!addressId) {
    return { success: false, error: "Address ID is required" }
  }

  const address = {
    first_name: formData.get("first_name") as string,
    last_name: formData.get("last_name") as string,
    company: formData.get("company") as string,
    address_1: formData.get("address_1") as string,
    address_2: formData.get("address_2") as string,
    city: formData.get("city") as string,
    postal_code: formData.get("postal_code") as string,
    province: formData.get("province") as string,
    country_code: formData.get("country_code") as string,
  } as HttpTypes.StoreUpdateCustomerAddress

  const phone = formData.get("phone") as string

  if (phone) {
    address.phone = phone
  }

  const headers = {
    ...(await getAuthHeaders()),
  }

  return sdk.store.customer
    .updateAddress(addressId, address, {}, headers)
    .then(async () => {
      const customerCacheTag = await getCacheTag("customers")
      revalidateTag(customerCacheTag)
      return { success: true, error: null }
    })
    .catch((err) => {
      return { success: false, error: err.toString() }
    })
}
