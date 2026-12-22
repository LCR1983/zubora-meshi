import { ArrowLeft, Share2 } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Found } from '../lib/zukan'
import { countFound } from '../lib/zukan'
import { nextRankOf, rankOf, rankShareText, totalHours } from '../lib/rank'
import { tweetUrl } from '../lib/share'
import { formatHours } from '../lib/time'
import type { Recipe } from '../types'

interface Props {
  recipes: Recipe[]
  found: Found
  /** 詳細から戻ってきたときに、見ていた料理へ戻すためのid */
  returnTo: string | null
  onOpen: (id: string) => void
  onOpenReward: () => void
  onBack: () => void
}

/** 一定数の料理に出会うと現れる隠し機能。未発見の料理は名前を伏せて並べる */
export function ZukanScreen({ recipes, found, returnTo, onOpen, onOpenReward, onBack }: Props) {
  const heading = useRef<HTMLHeadingElement>(null)
  const lastOpened = useRef<HTMLButtonElement>(null)
  const count = countFound(recipes, found)
  const hours = totalHours(recipes, found)
  const rank = rankOf(hours)
  const next = nextRankOf(hours)

  useEffect(() => {
    if (lastOpened.current) lastOpened.current.focus()
    else heading.current?.focus({ preventScroll: true })
  }, [])

  return (
    <main className="min-h-dvh bg-mint">
      <div className="mx-auto max-w-6xl px-4 pt-4 pb-16 sm:px-8">
        <button type="button" onClick={onBack} className="flex min-h-11 items-center gap-1.5 font-bold">
          <ArrowLeft aria-hidden className="size-5" strokeWidth={3} />
          もどる
        </button>
        <h1 ref={heading} tabIndex={-1} className="mt-3 font-pop text-4xl outline-none sm:text-5xl">
          ズボラめし図鑑
        </h1>
        <p className="mt-3 font-bold">
          {count === recipes.length
            ? '全部みつけました！もう立派なズボラさんです🎉'
            : '出会ったカンタンごはんが、ここにたまっていきます。'}
        </p>
        <div className="mt-5 flex max-w-md items-center gap-4">
          <progress
            value={count}
            max={recipes.length}
            aria-label="みつけた料理の数"
            className="h-4 flex-1 appearance-none overflow-hidden rounded-full bg-white [&::-moz-progress-bar]:bg-orange [&::-webkit-progress-bar]:bg-white [&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:bg-orange"
          />
          <p className="font-pop text-xl">
            {count}/{recipes.length}
          </p>
        </div>

        <section className="mt-7 flex flex-col gap-4 rounded-[2rem] bg-cream px-5 py-5 sm:flex-row sm:items-center sm:px-7">
          <p aria-hidden className="text-5xl">
            {rank.emoji}
          </p>
          <div className="flex-1">
            <h2 className="font-pop text-xl sm:text-2xl">{rank.title}</h2>
            <p className="font-bold">合計調理時間 {formatHours(hours)}</p>
            {next && (
              <p className="text-sm font-bold text-ink-soft">
                つぎの称号まで、あと{formatHours(next.from - hours)}
              </p>
            )}
          </div>
          <a
            href={tweetUrl(rankShareText(count, hours))}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-13 items-center justify-center gap-2 rounded-full bg-ink px-6 font-pop text-white active:translate-y-1"
          >
            <Share2 aria-hidden className="size-5" strokeWidth={3} />
            称号をシェアする
          </a>
        </section>

        {count === recipes.length && (
          <button
            type="button"
            onClick={onOpenReward}
            className="mt-5 min-h-16 w-full rounded-[2rem] bg-lemon px-6 font-pop text-lg active:translate-y-1"
          >
            🏆 ごほうびレシピを見る
          </button>
        )}

        <ol className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
          {recipes.map((recipe, index) => {
            const number = `No.${String(index + 1).padStart(2, '0')}`
            if (!(recipe.id in found)) {
              return (
                <li key={recipe.id} className="px-2 text-center">
                  <div
                    aria-hidden
                    className="mx-auto grid aspect-square w-full max-w-36 place-items-center rounded-full border-4 border-dashed border-mint-deep font-pop text-4xl text-mint-deep"
                  >
                    ？
                  </div>
                  <p className="mt-3 text-sm font-bold text-mint-deep">{number}</p>
                  <p className="font-black text-mint-deep">まだひみつ</p>
                </li>
              )
            }
            return (
              <li key={recipe.id}>
                <button
                  type="button"
                  ref={recipe.id === returnTo ? lastOpened : undefined}
                  onClick={() => onOpen(recipe.id)}
                  className="group w-full rounded-3xl px-2 pb-2 text-center"
                >
                  <span
                    aria-hidden
                    className="mx-auto grid aspect-square w-full max-w-36 place-items-center rounded-full border-[10px] border-white bg-cream text-5xl shadow-[0_5px_0_#7cc4aa] transition-transform group-hover:-rotate-6"
                  >
                    {recipe.emoji}
                  </span>
                  <span className="mt-3 block text-sm font-bold">{number}</span>
                  <span className="block leading-snug font-black wrap-anywhere">{recipe.name}</span>
                  <span className="mt-1 block text-sm font-bold">⏰ {recipe.time}</span>
                </button>
              </li>
            )
          })}
        </ol>
      </div>
    </main>
  )
}
