import type { Recipe } from '../types'
import { hash } from './hash'

const score = (recipe: Recipe, ingredients: string[]) =>
  ingredients.filter((name) => recipe.tags.includes(name)).length

/**
 * 最初の1品。タグが一番多く合う料理を選び、同点なら食材の組み合わせのハッシュで決める。
 * 定番タグにない食材だけのときは全料理が0点で並ぶので、ハッシュがそのまま行き先を決める。
 */
export function matchRecipe(recipes: Recipe[], ingredients: string[]): Recipe {
  const best = Math.max(...recipes.map((recipe) => score(recipe, ingredients)))
  const candidates = recipes.filter((recipe) => score(recipe, ingredients) === best)
  return candidates[hash([...ingredients].sort().join('|')) % candidates.length]
}

/**
 * 再ガチャ。まだ見ていない料理のうち、入れた食材をもともと使う料理を先に引く。
 * その中では、図鑑にまだ載っていない料理（isFound が false）を優先する。
 * それがなくなったら残りから、全部見たら今の1品以外から引き直す。
 */
export function rerollRecipe(
  recipes: Recipe[],
  seenIds: string[],
  ingredients: string[],
  isFound: (id: string) => boolean = () => false,
  random: () => number = Math.random,
): Recipe {
  const unseen = recipes.filter((recipe) => !seenIds.includes(recipe.id))
  const rest = unseen.length > 0 ? unseen : recipes.filter((recipe) => recipe.id !== seenIds.at(-1))
  const matching = rest.filter((recipe) => score(recipe, ingredients) > 0)
  const candidates = matching.length > 0 ? matching : rest
  const fresh = candidates.filter((recipe) => !isFound(recipe.id))
  const pool = fresh.length > 0 ? fresh : candidates
  return pool[Math.floor(random() * pool.length)]
}
