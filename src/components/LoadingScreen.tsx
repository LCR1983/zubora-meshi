import { useEffect, useState } from 'react'
import { LOADING_MESSAGES } from '../data/excuses'

export function LoadingScreen({ durationMs }: { durationMs: number }) {
  const [messages] = useState(() => LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)])
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const timer = window.setTimeout(() => setIndex(1), durationMs / 2)
    return () => window.clearTimeout(timer)
  }, [durationMs])

  return (
    <main className="grid min-h-dvh place-items-center bg-mint px-6 text-center">
      <div>
        <div aria-hidden className="animate-toss text-8xl">
          🍳
        </div>
        <p role="status" className="mt-6 font-pop text-lg sm:text-2xl">
          {messages[index]}
        </p>
      </div>
    </main>
  )
}
