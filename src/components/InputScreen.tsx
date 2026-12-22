import { Search } from 'lucide-react'
import type { FilterId } from '../types'
import { CookingNotice } from './CookPanel'
import type { CookControls } from './CookPanel'
import { CustomIngredientInput } from './CustomIngredientInput'
import { FilterPicker } from './FilterPicker'
import { Fridge } from './Fridge'

interface Props {
  ingredients: string[]
  draft: string
  filters: FilterId[]
  needsIngredient: boolean
  onDraftChange: (draft: string) => void
  onAdd: (text: string) => void
  onToggleIngredient: (name: string) => void
  onToggleFilter: (id: FilterId) => void
  onSearch: () => void
  /** 「作ってみる」で調理中の料理 */
  cooking: CookControls['current']
  onOpenCooking: () => void
  /** 図鑑が解放されているときだけ渡される */
  zukan?: { count: number; total: number; onOpen: () => void }
}

export function InputScreen(props: Props) {
  const { ingredients, needsIngredient, onSearch } = props

  return (
    <main className="min-h-dvh bg-peach">
      <div className="mx-auto grid max-w-6xl gap-x-12 gap-y-7 px-4 pt-8 pb-36 sm:px-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:grid-rows-[auto_1fr] lg:pt-14 lg:pb-16">
        <header>
          <h1 className="font-pop text-[2.6rem] leading-[1.15] sm:text-6xl">
            <span className="block">秒速</span>
            <span className="block">ズボラめし</span>
          </h1>
          <p className="mt-4 max-w-[26em] text-lg font-bold">
            冷蔵庫のあまりものをポチポチえらぶだけ。やる気1%のあなたにぴったりの、超カンタンごはんを見つけます🍳
          </p>
          {props.cooking && <CookingNotice current={props.cooking} onOpen={props.onOpenCooking} />}
        </header>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <Fridge selected={ingredients} onToggle={props.onToggleIngredient} zukan={props.zukan} />
        </div>

        <div className="space-y-7">
          <CustomIngredientInput
            ingredients={ingredients}
            draft={props.draft}
            onDraftChange={props.onDraftChange}
            onAdd={props.onAdd}
            onRemove={props.onToggleIngredient}
          />
          <FilterPicker selected={props.filters} onToggle={props.onToggleFilter} />

          {/* スマホでは画面下に貼りつけて、いつでも押せるようにする */}
          <div className="fixed inset-x-0 bottom-0 z-10 bg-peach px-4 pt-2 pb-[max(0.9rem,env(safe-area-inset-bottom))] lg:static lg:p-0">
            <p role="status" className="min-h-6 text-center text-sm font-bold text-ink lg:text-left">
              {needsIngredient
                ? '食材をひとつ以上えらんでね🥕'
                : ingredients.length > 0 && `${ingredients.length}つの食材でさがします`}
            </p>
            <button
              type="button"
              onClick={onSearch}
              className="mt-1 flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-orange px-6 font-pop text-lg shadow-[0_6px_0_var(--color-orange-deep)] transition-transform hover:bg-[#ff9950] active:translate-y-1 active:shadow-[0_2px_0_var(--color-orange-deep)] sm:text-xl"
            >
              <Search aria-hidden className="size-6 shrink-0" strokeWidth={3} />
              カンタンレシピをさがす
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
