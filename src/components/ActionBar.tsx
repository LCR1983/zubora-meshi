import { BookOpen, Image, RefreshCw, Share2 } from 'lucide-react'
import { useState } from 'react'
import { shareUrl } from '../lib/share'
import type { Recipe } from '../types'
import { CardDialog } from './CardDialog'

interface Props {
  recipe: Recipe
  ingredients: string[]
  hint?: string | null
  onReroll: () => void
  /** 図鑑が解放されているときだけ渡される */
  onOpenZukan?: () => void
}

export function ActionBar({ recipe, ingredients, hint, onReroll, onOpenZukan }: Props) {
  const [showCard, setShowCard] = useState(false)
  const base =
    'flex min-h-16 items-center justify-center gap-3 rounded-full px-6 text-center font-pop transition-transform active:translate-y-1 sm:text-lg'
  return (
    <footer className="bg-peach">
      <div className="mx-auto grid max-w-5xl gap-4 px-4 py-10 sm:px-8 md:grid-cols-2">
        <button
          type="button"
          onClick={onReroll}
          className={`${base} bg-orange shadow-[0_6px_0_var(--color-orange-deep)]`}
        >
          <RefreshCw aria-hidden className="size-5 shrink-0" strokeWidth={3} />
          別のカンタンレシピを見る
        </button>
        <a
          href={shareUrl(recipe, ingredients)}
          target="_blank"
          rel="noopener noreferrer"
          className={`${base} bg-ink text-white shadow-[0_6px_0_#22120a]`}
        >
          <Share2 aria-hidden className="size-5 shrink-0" strokeWidth={3} />
          Xでシェアする
        </a>
        <button
          type="button"
          onClick={() => setShowCard(true)}
          className={`${base} bg-lemon shadow-[0_6px_0_#c79a1c] md:col-span-2 md:mx-auto md:w-1/2`}
        >
          <Image aria-hidden className="size-5 shrink-0" strokeWidth={3} />
          画像カードを作る
        </button>
        {showCard && (
          <CardDialog recipe={recipe} ingredients={ingredients} onClose={() => setShowCard(false)} />
        )}
        {hint && <p className="text-center font-bold md:col-span-2">{hint}</p>}
        {onOpenZukan && (
          <button
            type="button"
            onClick={onOpenZukan}
            className="mx-auto flex min-h-11 items-center gap-2 px-4 font-black underline decoration-2 underline-offset-4 md:col-span-2"
          >
            <BookOpen aria-hidden className="size-5" strokeWidth={3} />
            ズボラめし図鑑を見る
          </button>
        )}
      </div>
    </footer>
  )
}
