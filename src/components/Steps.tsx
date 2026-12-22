import { emojiOf } from '../data/ingredients'
import { keepNote } from '../lib/text'
import { buildUsage } from '../lib/usage'
import type { Recipe } from '../types'

export function Steps({ recipe, ingredients }: { recipe: Recipe; ingredients: string[] }) {
  const usage = buildUsage(recipe, ingredients)

  return (
    <section>
      <h2 className="font-pop text-2xl">作り方はカンタン3ステップ！</h2>
      <ol className="mt-6 space-y-8">
        {recipe.steps.map((step, index) => (
          <li key={step.text} className="sm:flex sm:gap-6">
            <p className="font-pop text-lg text-orange-deep sm:w-24 sm:shrink-0 sm:text-center sm:leading-tight">
              STEP <span className="text-3xl sm:block sm:text-6xl">{index + 1}</span>
            </p>
            <div className="mt-1 max-w-[42em] sm:mt-0">
              <p className="text-lg leading-loose font-bold">{keepNote(step.text)}</p>
              <p className="mt-1 font-black text-mint-deep">（{keepNote(step.aside)}）</p>
              {usage[index].length > 0 && (
                <ul className="mt-3 space-y-2 rounded-2xl bg-mint-soft px-4 py-3 font-bold">
                  {usage[index].map((item) => (
                    <li key={item.names[0]} className="flex gap-2.5">
                      <span aria-hidden>{emojiOf(item.names[0])}</span>
                      <span className="min-w-0 wrap-anywhere">{keepNote(item.text)}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
      <aside className="mt-10 rounded-[2rem] rounded-br-none bg-lemon px-6 py-5 sm:px-8">
        <h3 className="font-pop text-lg">ワンポイントズボラアドバイス💡</h3>
        <p className="mt-1 font-bold">{keepNote(recipe.advice)}</p>
      </aside>
    </section>
  )
}
