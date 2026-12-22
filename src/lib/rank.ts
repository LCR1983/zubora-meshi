import type { Recipe } from '../types'
import { formatHours, hoursOf } from './time'
import type { Found } from './zukan'

export interface Rank {
  title: string
  emoji: string
  /** 出会った料理の合計調理時間が、この時間以上で名乗れる */
  from: number
}

export const RANKS: Rank[] = [
  { title: '見習いズボラ', emoji: '🐣', from: 0 },
  { title: 'かけだしズボラ', emoji: '🥄', from: 100 },
  { title: 'いっぱしのズボラ', emoji: '🍳', from: 400 },
  { title: 'ズボラ師範', emoji: '🥋', from: 1200 },
  { title: 'ズボラ仙人', emoji: '🧙', from: 4000 },
  { title: '伝説のズボラ', emoji: '👑', from: 16000 },
]

export const totalHours = (recipes: Recipe[], found: Found) =>
  recipes.filter((recipe) => recipe.id in found).reduce((sum, recipe) => sum + hoursOf(recipe.time), 0)

export const rankOf = (hours: number) => RANKS.findLast((rank) => hours >= rank.from)!
export const nextRankOf = (hours: number) => RANKS.find((rank) => hours < rank.from)

export const rankShareText = (count: number, hours: number) =>
  `秒速ズボラめしで「${rankOf(hours).title}」の称号をもらった。出会ったカンタンごはんは${count}品、合計調理時間は${formatHours(hours)}。 #秒速ズボラめし`
