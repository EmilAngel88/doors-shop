import { NextRequest, NextResponse } from "next/server"

type LeadPayload = {
  type?: "callback" | "consultation" | "measurement"
  name?: string
  phone?: string
  email?: string
  comment?: string
  context?: string
}

export async function POST(request: NextRequest) {
  let payload: LeadPayload

  try {
    payload = await request.json()
  } catch {
    return NextResponse.json(
      { error: "Некорректные данные формы" },
      { status: 400 }
    )
  }

  if (!payload.name?.trim() || !payload.phone?.trim() || !payload.type) {
    return NextResponse.json(
      { error: "Заполните имя, телефон и тип заявки" },
      { status: 400 }
    )
  }

  const backendUrl = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL

  if (backendUrl) {
    try {
      await fetch(`${backendUrl}/store/custom`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
        cache: "no-store",
      })
    } catch (error) {
      console.error("Lead request forwarding failed", error)
    }
  }

  console.log("Lead request received", payload)

  return NextResponse.json({ ok: true })
}
