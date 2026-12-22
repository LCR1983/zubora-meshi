import { emojiOf } from '../data/ingredients'
import { stepOf } from '../lib/usage'
import type { Recipe } from '../types'

export function Materials({ recipe, ingredients }: { recipe: Recipe; ingredients: string[] }) {
  return (
    <section>
      <h2 className="font-pop text-2xl">材料</h2>
      <div className="mt-5 grid items-start gap-8 md:grid-cols-2 md:gap-12">
        {ingredients.length > 0 && (
          <div className="min-w-0">
            <h3 className="font-pop text-lg text-mint-deep">おうちにあるもの✨</h3>
            <ul className="mt-2">
              {ingredients.map((name, index) => (
                <li key={name} className="flex gap-3 border-b-2 border-mint py-3">
                  <span aria-hidden className="text-2xl leading-tight">
                    {emojiOf(name)}
                  </span>
                  <div className="min-w-0">
                    <p className="font-black wrap-anywhere">{name}</p>
                    <p className="text-sm text-ink-soft wrap-anywhere">STEP {stepOf(index) + 1}で使います♪</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="min-w-0 drop-shadow-[0_4px_0_#ead9b8]">
          <div className="receipt bg-white px-5 sm:px-7">
            <h3 className="text-center font-pop text-lg text-orange-deep">ちょっと買い足すもの♪</h3>
            <ul className="mt-3">
              {recipe.shopping.map((item) => (
                <li key={item.name} className="flex items-baseline gap-2 py-1.5 font-bold">
                  <span className="min-w-0 wrap-anywhere">{item.name}</span>
                  <span aria-hidden className="min-w-4 flex-1 border-b-2 border-dotted border-peach" />
                  <span className="shrink-0">{item.amount}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 flex justify-between border-t-2 border-dashed border-ink pt-3 font-black">
              <span>お買いもの</span>
              <span>たったの{recipe.shopping.length}点！</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
