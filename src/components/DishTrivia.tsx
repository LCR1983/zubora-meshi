import { ExternalLink } from 'lucide-react'
import { imageSearchUrl } from '../lib/share'
import type { Recipe } from '../types'

/** ここだけ急に真顔になる、実在料理のガチ解説 */
export function DishTrivia({ recipe }: { recipe: Recipe }) {
  return (
    <section className="bg-white font-mincho">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-8 sm:py-16">
        <h2 className="text-2xl font-bold">この料理は実在します</h2>
        <div className="mt-6 gap-12 md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <dl className="space-y-4">
            <div>
              <dt className="text-sm text-ink-soft">料理名</dt>
              <dd className="text-lg font-bold">
                {recipe.name}
                <span className="block text-base font-medium" translate="no">
                  {recipe.nativeName}
                </span>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">発祥国・地域</dt>
              <dd className="text-lg font-bold">
                {recipe.flag} {recipe.origin}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-ink-soft">実際の所要時間</dt>
              <dd className="text-lg font-bold">{recipe.time}</dd>
            </div>
          </dl>
          <div className="mt-8 max-w-[40em] space-y-4 leading-loose md:mt-0">
            {recipe.history.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <a
              href={imageSearchUrl(recipe)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-13 items-center gap-2 rounded-full border-2 border-ink px-5 font-maru font-black hover:bg-cream"
            >
              Googleで実物を画像検索する🔍
              <ExternalLink aria-hidden className="size-4 shrink-0" strokeWidth={3} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
