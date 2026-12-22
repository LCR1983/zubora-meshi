import type { Recipe } from '../types'
import { load, save } from './storage'

/** 何種類の料理に出会うと図鑑が解放されるか */
export const UNLOCK_COUNT = 8
/** 残りがこの数以下になったら、結果画面でにおわせる */
const HINT_WITHIN = 4

const STORAGE_KEY = 'zubora-meshi:zukan'

/** 料理のid → 初めて出会った日時（ISO形式） */
export type Found = Record<string, string>

export function loadFound(): Found {
  const saved = load(STORAGE_KEY)
  if (typeof saved !== 'object' || saved === null || Array.isArray(saved)) return {}
  return Object.fromEntries(Object.entries(saved).filter(([, at]) => typeof at === 'string'))
}

export const saveFound = (found: Found) => save(STORAGE_KEY, found)

export const addFound = (found: Found, id: string, now = new Date()): Found =>
  id in found ? found : { ...found, [id]: now.toISOString() }

/** 今も収録されている料理だけを数える */
export const countFound = (recipes: Recipe[], found: Found) =>
  recipes.filter((recipe) => recipe.id in found).length

export const isUnlocked = (count: number) => count >= UNLOCK_COUNT

/** 解放前のにおわせ。まだ遠い、またはもう解放済みなら null */
export function unlockHint(count: number): string | null {
  const left = UNLOCK_COUNT - count
  return left > 0 && left <= HINT_WITHIN ? `あと${left}品で、なにかが起きる気がします…👀` : null
}
