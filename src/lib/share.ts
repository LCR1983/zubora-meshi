import type { Recipe } from '../types'

const LIMIT = 280

/** Xの文字数。全角は2、半角は1で数え、280が上限 */
export const tweetLength = (text: string) =>
  [...text].reduce((sum, char) => sum + (char.codePointAt(0)! <= 0x10ff ? 1 : 2), 0)

export function buildShareText(recipe: Recipe, ingredients: string[]): string {
  const compose = (count: number) => {
    const shown = ingredients.slice(0, count).join('、')
    const rest = ingredients.length > count ? ' ほか' : ''
    const shopping = recipe.shopping
      .slice(0, 3)
      .map((item) => `${item.name}${item.amount}`)
      .join('、')
    return `冷蔵庫の「${shown}${rest}」を入れたら、調理時間${recipe.time}の${recipe.genre}『${recipe.name}』を提案された。買い足すもの：${shopping}。 #秒速ズボラめし`
  }
  let count = Math.min(ingredients.length, 5)
  while (count > 1 && tweetLength(compose(count)) > LIMIT) count--
  return compose(count)
}

export const tweetUrl = (text: string) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`

export const shareUrl = (recipe: Recipe, ingredients: string[]) =>
  tweetUrl(buildShareText(recipe, ingredients))

export const imageSearchUrl = (recipe: Recipe) =>
  `https://www.google.com/search?tbm=isch&q=${encodeURIComponent(recipe.searchQuery)}`
