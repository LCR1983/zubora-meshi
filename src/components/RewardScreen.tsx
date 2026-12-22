import { ArrowLeft } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { REWARD } from '../data/reward'

export function RewardScreen({ onBack }: { onBack: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    heading.current?.focus({ preventScroll: true })
  }, [])

  return (
    <main className="min-h-dvh bg-lemon">
      <div className="mx-auto max-w-3xl px-4 pt-4 pb-16 sm:px-8">
        <button type="button" onClick={onBack} className="flex min-h-11 items-center gap-1.5 font-bold">
          <ArrowLeft aria-hidden className="size-5" strokeWidth={3} />
          図鑑にもどる
        </button>
        <div className="mt-4 text-center">
          <p
            aria-hidden
            className="mx-auto grid size-48 animate-pop place-items-center rounded-full border-[16px] border-white bg-cream text-[5.5rem] leading-none"
          >
            🌱
          </p>
          <p className="mt-5 font-bold">長い旅、おつかれさまでした。これだけは、本当にカンタンです。</p>
          <h1
            ref={heading}
            tabIndex={-1}
            className="mt-2 font-pop text-3xl leading-tight outline-none sm:text-5xl"
          >
            {REWARD.title}
          </h1>
          <p className="mt-4 font-pop text-xl">⏰ 調理時間 {REWARD.time}（本当に）</p>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {REWARD.cleared.map((label) => (
              <li
                key={label}
                className="rounded-full bg-mint-deep px-3.5 py-0.5 text-sm font-black text-white"
              >
                ✓ {label}
              </li>
            ))}
          </ul>
        </div>

        <h2 className="mt-10 font-pop text-xl">材料</h2>
        <ul className="mt-2">
          {REWARD.materials.map((item) => (
            <li
              key={item.name}
              className="flex justify-between gap-4 border-b-2 border-dotted border-ink py-2 font-bold"
            >
              <span>{item.name}</span>
              <span className="shrink-0">{item.amount}</span>
            </li>
          ))}
        </ul>

        <h2 className="mt-10 font-pop text-xl">作り方</h2>
        <ol className="mt-3 space-y-5">
          {REWARD.steps.map((step, index) => (
            <li key={step} className="flex gap-4 text-lg font-bold">
              <span className="font-pop text-3xl leading-tight">{index + 1}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-center font-pop text-lg">※言い訳はありません</p>
      </div>
    </main>
  )
}
