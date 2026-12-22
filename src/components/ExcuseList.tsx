import { FILTERS, buildExcuse } from '../data/excuses'
import { keepNote } from '../lib/text'
import type { FilterId, Recipe } from '../types'

export function ExcuseList({ filters, recipe }: { filters: FilterId[]; recipe: Recipe }) {
  return (
    <section className="rounded-[2rem] bg-mint px-5 py-6 sm:px-8">
      <h2 className="font-pop text-xl sm:text-2xl">こだわり条件クリア！✨</h2>
      <ul className="mt-4 space-y-4">
        {FILTERS.filter((filter) => filters.includes(filter.id)).map((filter) => (
          <li key={filter.id} className="gap-4 sm:flex sm:items-baseline">
            <span className="inline-block shrink-0 rounded-full bg-mint-deep px-3.5 py-0.5 text-sm font-black text-white sm:w-44 sm:text-center">
              ✓ {filter.cleared}
            </span>
            <p className="mt-1 font-bold sm:mt-0">{keepNote(buildExcuse(filter.id, recipe))}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
