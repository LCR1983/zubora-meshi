import { describe, expect, it } from 'vitest'
import { FILTERS, buildExcuse } from '../data/excuses'
import { PRESET_NAMES, canonicalName } from '../data/ingredients'
import { RECIPES } from '../data/recipes'
import { wrapLines } from './card'
import { remainingMs } from './cooking'
import { RANKS, nextRankOf, rankOf, rankShareText, totalHours } from './rank'
import { formatRemaining, hoursOf } from './time'
import { matchRecipe, rerollRecipe } from './match'
import { buildUsage } from './usage'
import { UNLOCK_COUNT, addFound, countFound, isUnlocked, unlockHint } from './zukan'
import { buildShareText, shareUrl, tweetLength } from './share'

describe('料理データ', () => {
  it('20品以上あり、idが重複しない', () => {
    expect(RECIPES.length).toBeGreaterThanOrEqual(20)
    expect(new Set(RECIPES.map((r) => r.id)).size).toBe(RECIPES.length)
  })

  it.each(RECIPES)('$name：タグ・材料・解説がそろっている', (recipe) => {
    expect(recipe.tags.filter((tag) => !PRESET_NAMES.includes(tag))).toEqual([])
    expect(recipe.shopping.length).toBeGreaterThanOrEqual(8)
    for (const item of recipe.shopping) {
      expect(item.name).toBeTruthy()
      expect(item.amount).toBeTruthy()
    }
    expect(recipe.steps).toHaveLength(3)
    expect(recipe.history.length).toBeGreaterThanOrEqual(2)
  })
})

it('定番食材は30種類以上で、重複しない', () => {
  expect(PRESET_NAMES.length).toBeGreaterThanOrEqual(30)
  expect(new Set(PRESET_NAMES).size).toBe(PRESET_NAMES.length)
  expect(canonicalName('ニンジン')).toBe('にんじん')
})

describe('マッチング', () => {
  it('タグが一番多く合う料理を選ぶ', () => {
    const picked = matchRecipe(RECIPES, ['パスタ', 'ひき肉', 'チーズ'])
    expect(picked.id).toBe('timpano')
  })

  it('同じ食材なら選ぶ順番が違っても同じ料理になる', () => {
    expect(matchRecipe(RECIPES, ['もやし', 'うまい棒'])).toBe(matchRecipe(RECIPES, ['うまい棒', 'もやし']))
  })

  it('自由入力だけでも、料理がかたよらない', () => {
    const words = [
      'うまい棒',
      'プロテイン',
      'グミ',
      'カップ麺',
      'ポテチ',
      'コーラ',
      'アイス',
      '柿の種',
      'ラムネ',
      'のど飴',
    ]
    expect(new Set(words.map((word) => matchRecipe(RECIPES, [word]).id)).size).toBeGreaterThanOrEqual(5)
  })

  it('再ガチャは全部見るまで重複せず、見終わっても同じ料理は続かない', () => {
    const seen = [RECIPES[0].id]
    while (seen.length < RECIPES.length) seen.push(rerollRecipe(RECIPES, seen, ['卵']).id)
    expect(new Set(seen).size).toBe(RECIPES.length)
    for (const value of [0, 0.5, 0.999]) {
      expect(rerollRecipe(RECIPES, seen, [], undefined, () => value).id).not.toBe(seen.at(-1))
    }
  })
})

describe('言い訳とこじつけ', () => {
  it('どの料理でも、全部のこだわり条件に言い訳が出る', () => {
    for (const recipe of RECIPES) {
      for (const filter of FILTERS) expect(buildExcuse(filter.id, recipe)).toContain('※')
    }
  })

  it.each([1, 2, 5, 9, 40])('入力した食材%i個が、どの料理でも残らず手順に出てくる', (size) => {
    const list = ['うまい棒', ...PRESET_NAMES, 'プロテイン', 'グミ', '柿の種', 'のど飴'].slice(0, size)
    for (const recipe of RECIPES) {
      const lines = buildUsage(recipe, list).flat()
      expect(lines.flatMap((line) => line.names).sort()).toEqual([...list].sort())
      for (const line of lines) for (const name of line.names) expect(line.text).toContain(name)
    }
  })

  it('組み込む作業は、どの料理も「ます」で終わる', () => {
    for (const recipe of RECIPES) for (const text of recipe.addTo) expect(text).toMatch(/ます$/)
  })
})

describe('再ガチャの優先順', () => {
  it('入れた食材をもともと使う料理が、先に出る', () => {
    const using = RECIPES.filter((r) => r.tags.includes('ヨーグルト') || r.tags.includes('パスタ'))
    expect(using).toContain(rerollRecipe(RECIPES, [], ['ヨーグルト', 'パスタ']))
  })

  it('図鑑にまだない料理が、先に出る', () => {
    const last = RECIPES[30].id
    expect(rerollRecipe(RECIPES, [], [], (id) => id !== last).id).toBe(last)
  })
})

describe('図鑑', () => {
  it('決まった数の料理に出会うと解放され、同じ料理は重ねて数えない', () => {
    let found = {}
    for (const recipe of RECIPES.slice(0, UNLOCK_COUNT - 1)) found = addFound(found, recipe.id)
    found = addFound(found, RECIPES[0].id)
    expect(isUnlocked(countFound(RECIPES, found))).toBe(false)
    expect(unlockHint(countFound(RECIPES, found))).toContain('あと1品')
    found = addFound(found, RECIPES[UNLOCK_COUNT].id)
    expect(isUnlocked(countFound(RECIPES, found))).toBe(true)
    expect(unlockHint(countFound(RECIPES, found))).toBeNull()
  })

  it('収録をやめた料理は数えない', () => {
    expect(countFound(RECIPES, addFound({}, 'no-such-dish'))).toBe(0)
  })
})

describe('Xシェア', () => {
  it.each(RECIPES)('$name：食材が多くても長くても280以内に収まる', (recipe) => {
    const long = Array.from({ length: 6 }, (_, i) => `${i}`.padEnd(20, 'あ'))
    for (const list of [PRESET_NAMES, long, ['もやし', 'ツナ缶']]) {
      expect(tweetLength(buildShareText(recipe, list))).toBeLessThanOrEqual(280)
    }
  })

  it('仕様どおりの形式になる', () => {
    expect(buildShareText(RECIPES[0], ['もやし', 'ツナ缶'])).toBe(
      '冷蔵庫の「もやし、ツナ缶」を入れたら、調理時間約72時間のフランス古典料理『リエーヴル・ア・ラ・ロワイヤル』を提案された。買い足すもの：野ウサギ1羽、フォアグラ400g、野ウサギの血200ml。 #秒速ズボラめし',
    )
    expect(shareUrl(RECIPES[0], ['もやし'])).toMatch(/^https:\/\/twitter\.com\/intent\/tweet\?text=/)
  })
})

describe('称号', () => {
  it('どの料理の所要時間も時間数に直せる', () => {
    for (const recipe of RECIPES) expect(hoursOf(recipe.time)).toBeGreaterThan(0)
    expect(hoursOf('約8,760時間')).toBe(8760)
    expect(() => hoursOf('約3日')).toThrow()
  })

  it('最初は見習いで、全部集めると伝説になる', () => {
    const all = Object.fromEntries(RECIPES.map((r) => [r.id, 'x']))
    expect(rankOf(0)).toBe(RANKS[0])
    expect(nextRankOf(0)).toBe(RANKS[1])
    expect(rankOf(totalHours(RECIPES, all))).toBe(RANKS.at(-1))
    expect(nextRankOf(totalHours(RECIPES, all))).toBeUndefined()
    expect(tweetLength(rankShareText(RECIPES.length, totalHours(RECIPES, all)))).toBeLessThanOrEqual(280)
  })
})

describe('作ってみるタイマー', () => {
  it('開始からの経過を引き、0より下にはならない', () => {
    const cooking = { recipeId: RECIPES[0].id, startedAt: 0 }
    expect(formatRemaining(remainingMs(RECIPES[0], cooking, 1000))).toBe('71時間59分59秒')
    expect(remainingMs(RECIPES[0], cooking, 73 * 3_600_000)).toBe(0)
  })
})

it('画像カードの折り返しは2行までで、改行の印を優先する', () => {
  const measure = (text: string) => [...text].length
  expect(wrapLines('炊きこみ\u200bカレーごはん', 8, measure)).toEqual(['炊きこみ', 'カレーごはん'])
  expect(wrapLines('炊きこみ\u200bカレーごはん', 20, measure)).toEqual(['炊きこみカレーごはん'])
  expect(wrapLines('あ'.repeat(30), 10, measure)).toHaveLength(2)
})
