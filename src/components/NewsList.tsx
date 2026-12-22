import type { ReactNode } from 'react'
import type { Rank } from '../lib/rank'

/** この1品に出会ったことで起きた、うれしいこと */
export interface News {
  unlocked: boolean
  promotedTo: Rank | null
  completed: boolean
}

export const NO_NEWS: News = { unlocked: false, promotedTo: null, completed: false }

function Item({ emoji, title, children }: { emoji: string; title: string; children?: ReactNode }) {
  return (
    <section className="rounded-[2rem] bg-lemon px-5 py-6 text-center sm:px-8">
      <p aria-hidden className="animate-pop text-6xl">
        {emoji}
      </p>
      <h2 className="mt-2 font-pop text-xl sm:text-2xl">{title}</h2>
      {children}
    </section>
  )
}

const BUTTON = 'mt-4 min-h-13 rounded-full bg-ink px-7 font-pop text-white active:translate-y-1'

interface Props {
  news: News
  onOpenZukan: () => void
  onOpenReward: () => void
}

export function NewsList({ news, onOpenZukan, onOpenReward }: Props) {
  if (!news.unlocked && !news.promotedTo && !news.completed) return null
  return (
    <div role="status" className="space-y-5">
      {news.completed && (
        <Item emoji="🏆" title="図鑑コンプリート！ごほうびレシピが解放されました">
          <button type="button" onClick={onOpenReward} className={BUTTON}>
            ごほうびレシピを見る
          </button>
        </Item>
      )}
      {news.unlocked && (
        <Item emoji="📖" title="かくし機能「ズボラめし図鑑」が解放されました！">
          <button type="button" onClick={onOpenZukan} className={BUTTON}>
            図鑑をひらく
          </button>
        </Item>
      )}
      {news.promotedTo && (
        <Item emoji={news.promotedTo.emoji} title={`「${news.promotedTo.title}」に昇格しました！`} />
      )}
    </div>
  )
}
