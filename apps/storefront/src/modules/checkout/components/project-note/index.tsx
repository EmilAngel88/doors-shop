"use client"

import { updateCart } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import {
  Button,
  Checkbox,
  Label,
  Textarea,
  Text,
  Heading,
} from "@modules/common/components/ui"
import { ChangeEvent, useState, useTransition } from "react"

type ProjectNoteProps = {
  cart: HttpTypes.StoreCart
  compact?: boolean
}

const ProjectNote = ({ cart, compact = false }: ProjectNoteProps) => {
  const metadata = ((cart.metadata || {}) as Record<string, unknown>) || {}
  const initialValue = String(metadata.project_note || "")
  const [needsMeasurement, setNeedsMeasurement] = useState(
    Boolean(metadata.needs_measurement)
  )
  const [needsInstallation, setNeedsInstallation] = useState(
    Boolean(metadata.needs_installation)
  )
  const [needsLifting, setNeedsLifting] = useState(
    Boolean(metadata.needs_lifting)
  )
  const [note, setNote] = useState(initialValue)
  const [saved, setSaved] = useState(
    initialValue.length > 0 ||
      Boolean(metadata.needs_measurement) ||
      Boolean(metadata.needs_installation) ||
      Boolean(metadata.needs_lifting)
  )
  const [error, setError] = useState<string | null>(null)
  const [isPending, startTransition] = useTransition()

  const saveNote = () => {
    setError(null)

    startTransition(async () => {
      try {
        await updateCart({
          metadata: {
            ...metadata,
            project_note: note.trim(),
            needs_measurement: needsMeasurement,
            needs_installation: needsInstallation,
            needs_lifting: needsLifting,
          } as Record<string, unknown>,
        } as HttpTypes.StoreUpdateCart)

        setSaved(
          Boolean(note.trim()) ||
            needsMeasurement ||
            needsInstallation ||
            needsLifting
        )
      } catch (e) {
        setError(e instanceof Error ? e.message : "Не удалось сохранить комментарий.")
      }
    })
  }

  return (
    <div
      className={[
        "rounded-[24px] border border-stone-200 bg-white",
        compact ? "px-4 py-4" : "px-5 py-5",
      ].join(" ")}
    >
      <Heading level="h3" className={compact ? "text-lg" : "text-xl"}>
        Комментарий по объекту
      </Heading>
      <Text className="mt-2 text-sm leading-7 text-stone-600">
        Укажите проём, этаж, сторону открывания, сроки, необходимость замера
        или монтажа. Менеджер увидит это до подтверждения заявки.
      </Text>
      <div className="mt-4 grid gap-3 rounded-[20px] border border-stone-200 bg-stone-50 px-4 py-4">
        <div className="flex items-center gap-3">
          <Checkbox
            id="needs_measurement"
            checked={needsMeasurement}
            onChange={() => setNeedsMeasurement((value) => !value)}
          />
          <Label htmlFor="needs_measurement" className="!transform-none text-sm">
            Нужен замер перед подтверждением заказа
          </Label>
        </div>
        <div className="flex items-center gap-3">
          <Checkbox
            id="needs_installation"
            checked={needsInstallation}
            onChange={() => setNeedsInstallation((value) => !value)}
          />
          <Label htmlFor="needs_installation" className="!transform-none text-sm">
            Нужен монтаж под ключ
          </Label>
        </div>
        <div className="flex items-center gap-3">
          <Checkbox
            id="needs_lifting"
            checked={needsLifting}
            onChange={() => setNeedsLifting((value) => !value)}
          />
          <Label htmlFor="needs_lifting" className="!transform-none text-sm">
            Нужен подъём и занос на этаж
          </Label>
        </div>
      </div>
      <Textarea
        className="mt-4 min-h-[132px] rounded-2xl border-stone-200"
        value={note}
        onChange={(event: ChangeEvent<HTMLTextAreaElement>) =>
          setNote(event.target.value)
        }
        placeholder="Например: квартира, 9 этаж, нужен подъём и монтаж. Проём нестандартный, открывание вправо."
      />
      <div className="mt-4 flex items-center justify-between gap-4">
        <Text className="text-xs uppercase tracking-[0.16em] text-stone-400">
          {saved ? "Комментарий сохранён" : "Сохраните перед оформлением"}
        </Text>
        <Button
          type="button"
          size="small"
          isLoading={isPending}
          onClick={saveNote}
          className="rounded-full bg-stone-950 px-5 text-white hover:bg-stone-800"
        >
          Сохранить
        </Button>
      </div>
      {error && <Text className="mt-3 text-sm text-rose-600">{error}</Text>}
    </div>
  )
}

export default ProjectNote
