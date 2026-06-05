import { Label, RadioGroup, Text, clx } from "@modules/common/components/ui"
type FilterRadioGroupProps = {
  title: string
  items: {
    value: string
    label: string
  }[]
  value: string
  handleChange: (value: string) => void
  "data-testid"?: string
}

const FilterRadioGroup = ({
  title,
  items,
  value,
  handleChange,
  "data-testid": dataTestId,
}: FilterRadioGroupProps) => {
  return (
    <div className="rounded-[24px] border border-[var(--door-line)] bg-white/90 p-4 shadow-[0_16px_36px_rgba(57,35,23,0.06)]">
      <Text className="txt-compact-small-plus uppercase tracking-[0.18em] text-[var(--door-muted)]">
        {title}
      </Text>
      <RadioGroup data-testid={dataTestId} className="mt-4 grid gap-2">
        {items?.map((i) => (
          <div
            key={i.value}
            className="flex"
          >
            <RadioGroup.Item
              checked={i.value === value}
              onChange={() => handleChange(i.value)}
              className="hidden peer"
              id={`${title}-${i.value}`}
              value={i.value}
            />
            <Label
              htmlFor={`${title}-${i.value}`}
              className={clx(
                "!txt-compact-small !transform-none w-full rounded-full border px-4 py-3 text-sm transition-colors hover:cursor-pointer",
                {
                  "border-[var(--door-accent)] bg-[var(--door-accent-soft)] text-[var(--door-ink)]":
                    i.value === value,
                  "border-[var(--door-line)] bg-[var(--door-surface)] text-[var(--door-muted)] hover:border-[var(--door-accent)] hover:bg-white":
                    i.value !== value,
                }
              )}
              data-testid="radio-label"
              data-active={i.value === value}
            >
              {i.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}

export default FilterRadioGroup
