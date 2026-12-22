import { useState } from 'react'
import type { Cooking } from '../lib/cooking'
import { remainingMs } from '../lib/cooking'
import { formatRemaining } from '../lib/time'
import { useNow } from '../lib/useNow'
import type { Recipe } from '../types'

export interface CookControls {
  /** 調理中の料理と開始時刻。なければ null */
  current: { recipe: Recipe; cooking: Cooking } | null
  onStart: (recipe: Recipe) => void
  onStop: () => void
}

function Countdown({ recipe, cooking }: { recipe: Recipe; cooking: Cooking }) {
  const left = remainingMs(recipe, cooking, useNow())
  if (left === 0) return <p className="font-pop text-2xl sm:text-4xl">できあがり！おつかれさまでした🎉</p>
  return (
    <p role="timer" className="font-pop text-2xl tabular-nums sm:text-4xl">
      残り{formatRemaining(left)}
    </p>
  )
}

/** 結果画面の「作ってみる」 */
export function CookPanel({ recipe, cook }: { recipe: Recipe; cook: CookControls }) {
  const [quit, setQuit] = useState(false)
  const { current } = cook
  const cookingThis = current?.recipe.id === recipe.id

  if (current && cookingThis) {
    return (
      <section className="rounded-[2rem] bg-orange px-5 py-7 text-center sm:px-8">
        <p className="font-bold">🔥 ただいま調理中です。ページを閉じても時間は進みます</p>
        <div className="my-2">
          <Countdown {...current} />
        </div>
        <button
          type="button"
          onClick={() => {
            setQuit(true)
            cook.onStop()
          }}
          className="min-h-11 px-4 font-black underline decoration-2 underline-offset-4"
        >
          やっぱりやめる
        </button>
      </section>
    )
  }

  return (
    <section className="text-center">
      {quit && (
        <p role="status" className="mb-4 font-black">
          あきらめの早さ、まさにズボラの鑑です👏
        </p>
      )}
      {current && <p className="mb-3 font-bold">いまは「{current.recipe.name}」を調理中です</p>}
      <button
        type="button"
        onClick={() => {
          setQuit(false)
          cook.onStart(recipe)
        }}
        className="min-h-16 rounded-full bg-orange px-10 font-pop text-lg shadow-[0_6px_0_var(--color-orange-deep)] active:translate-y-1"
      >
        {current ? 'こっちに切りかえて作る' : 'さっそく作ってみる！'}
      </button>
    </section>
  )
}

/** トップ画面に出す、調理中のお知らせ */
export function CookingNotice({
  current,
  onOpen,
}: {
  current: NonNullable<CookControls['current']>
  onOpen: () => void
}) {
  const left = remainingMs(current.recipe, current.cooking, useNow())
  return (
    <button
      type="button"
      onClick={onOpen}
      className="mt-5 block w-full rounded-2xl bg-lemon px-5 py-3 text-left font-bold active:scale-[0.99]"
    >
      <span className="block">
        {current.recipe.emoji} {current.recipe.name}を調理中
      </span>
      <span className="block font-pop text-lg tabular-nums">
        {left > 0 ? `残り${formatRemaining(left)}` : 'できあがり！🎉'}
      </span>
    </button>
  )
}
