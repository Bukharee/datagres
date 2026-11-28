import { cn } from 'ui'

interface TwoOptionToggleProps {
  options: [string, string]
  activeOption: string
  onClickOption: (value: string) => void
  borderOverride?: string
}

export function TwoOptionToggle({
  options,
  activeOption,
  onClickOption,
  borderOverride,
}: TwoOptionToggleProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-md border bg-surface-100 p-0.5 text-xs',
        borderOverride ?? 'border-default'
      )}
    >
      {options.map((option) => {
        const value = option.toLowerCase()
        const isActive = activeOption.toLowerCase() === value
        return (
          <button
            key={option}
            type="button"
            onClick={() => onClickOption(value)}
            className={cn(
              'rounded px-2.5 py-1 font-medium transition-colors',
              isActive
                ? 'bg-surface-300 text-foreground shadow-sm'
                : 'text-foreground-light hover:text-foreground'
            )}
          >
            {option}
          </button>
        )
      })}
    </div>
  )
}
