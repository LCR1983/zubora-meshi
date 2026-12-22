import type { Recipe } from '../types'
import { load, save } from './storage'
import { hoursOf } from './time'

const STORAGE_KEY = 'zubora-meshi:cooking'

/** 「作ってみる」で調理中の料理。ページを閉じても時間は進む */
export interface Cooking {
  recipeId: string
  /** 開始時刻（ミリ秒） */
  startedAt: number
}

export function loadCooking(): Cooking | null {
  const saved = load(STORAGE_KEY) as Partial<Cooking> | null
  return typeof saved?.recipeId === 'string' && typeof saved.startedAt === 'number'
    ? { recipeId: saved.recipeId, startedAt: saved.startedAt }
    : null
}

export const saveCooking = (cooking: Cooking | null) => save(STORAGE_KEY, cooking)

export const remainingMs = (recipe: Recipe, cooking: Cooking, now: number) =>
  Math.max(0, cooking.startedAt + hoursOf(recipe.time) * 3_600_000 - now)
