import { ArrowLeft } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { FilterId, Recipe } from '../types'
import { ActionBar } from './ActionBar'
import { CookPanel } from './CookPanel'
import type { CookControls } from './CookPanel'
import { DishTrivia } from './DishTrivia'
import { ExcuseList } from './ExcuseList'
import { Materials } from './Materials'
import { NewsList } from './NewsList'
import type { News } from './NewsList'
import { Steps } from './Steps'

const HEADINGS = {
  search: { back: '食材をえらびなおす', lead: 'あなたにぴったりのカンタンごはん、見つかりました！' },
  zukan: { back: '図鑑にもどる', lead: 'まえに出会ったカンタンごはん' },
  cooking: { back: '冷蔵庫にもどる', lead: 'ただいま調理中のカンタンごはん' },
}

interface Props {
  recipe: Recipe
  ingredients: string[]
  filters: FilterId[]
  /** 検索以外から開いたときの入口。食材・再ガチャ・シェアのない見返し用の表示になる */
  from?: 'zukan' | 'cooking'
  news?: News
  cook: CookControls
  hint?: string | null
  onReroll?: () => void
  /** 図鑑を開く。解放前のボタン表示は zukanUnlocked で決める */
  onOpenZukan?: () => void
  zukanUnlocked?: boolean
  onOpenReward?: () => void
  onBack: () => void
}

export function ResultScreen(props: Props) {
  const { recipe, ingredients, filters, from, news, cook, hint } = props
  const { onReroll, onOpenZukan, zukanUnlocked, onOpenReward, onBack } = props
  const heading = useRef<HTMLHeadingElement>(null)

  // 画面が切り替わったことが読み上げでも伝わるように、見出しへフォーカスを移す
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [])

  return (
    <main className="min-h-dvh">
      <header className="bg-peach">
        <div className="mx-auto max-w-5xl px-4 pt-4 pb-10 sm:px-8">
          <button type="button" onClick={onBack} className="flex min-h-11 items-center gap-1.5 font-bold">
            <ArrowLeft aria-hidden className="size-5" strokeWidth={3} />
            {HEADINGS[from ?? 'search'].back}
          </button>
          <div className="mt-3 flex flex-col items-center gap-6 text-center sm:flex-row sm:gap-10 sm:text-left">
            <div
              aria-hidden
              className="grid size-44 shrink-0 animate-pop place-items-center rounded-full border-[14px] border-white bg-cream text-[5rem] leading-none shadow-[0_8px_0_#e9a26c] sm:size-60 sm:border-[18px] sm:text-[7rem]"
            >
              {recipe.emoji}
            </div>
            <div className="w-full min-w-0 sm:flex-1">
              <p className="font-bold text-balance">{HEADINGS[from ?? 'search'].lead}</p>
              <h1
                ref={heading}
                tabIndex={-1}
                className="mt-2 font-pop text-[1.65rem] leading-tight wrap-anywhere outline-none sm:text-[2.6rem]"
              >
                {recipe.cuteTitle}
              </h1>
              <p className="mt-4 text-lg leading-snug font-black">
                {recipe.name}
                <span className="block text-base font-bold" translate="no">
                  {recipe.nativeName}
                </span>
              </p>
              <p className="mt-4 inline-block rounded-2xl bg-lemon px-4 py-2 font-black">
                ⏰ 調理時間 <span className="font-pop text-xl font-normal">{recipe.time}</span>
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-10 sm:px-8">
        {news && onOpenReward && onOpenZukan && (
          <NewsList news={news} onOpenZukan={onOpenZukan} onOpenReward={onOpenReward} />
        )}
        {filters.length > 0 && <ExcuseList filters={filters} recipe={recipe} />}
        <Materials recipe={recipe} ingredients={ingredients} />
        <Steps recipe={recipe} ingredients={ingredients} />
        <CookPanel recipe={recipe} cook={cook} />
      </div>
      <DishTrivia recipe={recipe} />
      {onReroll && (
        <ActionBar
          recipe={recipe}
          ingredients={ingredients}
          hint={hint}
          onReroll={onReroll}
          onOpenZukan={zukanUnlocked ? onOpenZukan : undefined}
        />
      )}
    </main>
  )
}
