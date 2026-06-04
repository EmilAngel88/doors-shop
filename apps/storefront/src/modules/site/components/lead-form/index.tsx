"use client"

import { Button, Input, Text } from "@modules/common/components/ui"
import { FormEvent, useRef, useState } from "react"

type LeadFormProps = {
  title?: string
  description?: string
  type: "callback" | "consultation" | "measurement"
  compact?: boolean
  contextNote?: string
}

type LeadStatus = "idle" | "loading" | "success" | "error"

export default function LeadForm({
  title,
  description,
  type,
  compact = false,
  contextNote,
}: LeadFormProps) {
  const [status, setStatus] = useState<LeadStatus>("idle")
  const [message, setMessage] = useState("")
  const formRef = useRef<HTMLFormElement>(null)

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus("loading")
    setMessage("")

    const formData = new FormData(event.currentTarget)

    const payload = {
      type,
      name: String(formData.get("name") || ""),
      phone: String(formData.get("phone") || ""),
      email: String(formData.get("email") || ""),
      comment: String(formData.get("comment") || ""),
      context: contextNote || "",
    }

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      const json = await response.json()

      if (!response.ok) {
        throw new Error(json.error || "Ошибка отправки формы")
      }

      setStatus("success")
      setMessage(
        "Заявка отправлена. Менеджер свяжется с вами в ближайшее время."
      )
      formRef.current?.reset()
    } catch (error) {
      setStatus("error")
      setMessage(
        error instanceof Error
          ? error.message
          : "Не удалось отправить заявку. Попробуйте позже."
      )
    }
  }

  return (
    <div
      className={[
        "rounded-[28px] border border-stone-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.08)]",
        compact ? "p-5" : "p-8",
      ].join(" ")}
    >
      {title && <h3 className="text-2xl font-semibold text-stone-950">{title}</h3>}
      {description && (
        <Text className="mt-2 text-sm leading-6 text-stone-600">
          {description}
        </Text>
      )}

      <form
        ref={formRef}
        id={`lead-form-${type}`}
        onSubmit={submit}
        className="mt-6 grid gap-4"
      >
        <Input name="name" label="Имя" placeholder="Ваше имя" required />
        <Input
          name="phone"
          label="Телефон"
          placeholder="+7 (___) ___-__-__"
          required
        />
        <Input
          name="email"
          label="Эл. почта"
          placeholder="example@mail.ru"
          type="email"
        />
        {!compact && (
          <textarea
            name="comment"
            placeholder="Комментарий к заявке"
            className="min-h-28 rounded-md border border-gray-200 px-3 py-3 text-sm text-stone-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
          />
        )}
        <label className="flex items-start gap-3 text-xs leading-5 text-stone-500">
          <input type="checkbox" required className="mt-1" />
          <span>
            Согласен на обработку персональных данных и получение ответа по
            заявке.
          </span>
        </label>
        <Button
          type="submit"
          variant="primary"
          size="large"
          isLoading={status === "loading"}
          className="w-full rounded-full bg-stone-950 hover:bg-stone-800"
        >
          Отправить заявку
        </Button>
      </form>

      {message && (
        <Text
          className={`mt-4 text-sm ${
            status === "success" ? "text-emerald-700" : "text-red-700"
          }`}
        >
          {message}
        </Text>
      )}
    </div>
  )
}
