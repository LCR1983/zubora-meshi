import { FILTERS } from '../data/excuses'
import type { FilterId } from '../types'

interface Props {
  selected: FilterId[]
  onToggle: (id: FilterId) => void
}

export function FilterPicker({ selected, onToggle }: Props) {
  return (
    <fieldset>
      <legend className="font-pop text-lg">ズボラ度のこだわり</legend>
      <div className="mt-1 flex flex-col gap-x-6 sm:flex-row sm:flex-wrap">
        {FILTERS.map((filter) => (
          <label key={filter.id} className="flex min-h-11 cursor-pointer items-center gap-3 font-bold">
            <input
              type="checkbox"
              checked={selected.includes(filter.id)}
              onChange={() => onToggle(filter.id)}
              className="size-6 shrink-0 accent-mint-deep"
            />
            <span>
              <span aria-hidden>{filter.emoji} </span>
              {filter.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  )
}
