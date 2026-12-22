import type { ExcuseFacts, FilterId, Recipe } from '../types'
import { pick } from '../lib/hash'

export interface FilterOption {
  id: FilterId
  label: string
  emoji: string
  /** 結果画面のバッジに出す、言い切りの一言 */
  cleared: string
}

export const FILTERS: FilterOption[] = [
  { id: 'knife', label: '包丁を使いたくない', emoji: '🔪', cleared: '包丁いらず' },
  { id: 'fire', label: '火を使いたくない', emoji: '🔥', cleared: '火を使わない' },
  { id: 'fast', label: '5分以内で作りたい', emoji: '⏱️', cleared: '5分以内' },
  { id: 'dishes', label: '洗い物を減らしたい', emoji: '🫧', cleared: '洗い物すくなめ' },
  { id: 'microwave', label: 'レンジだけで完結させたい', emoji: '📦', cleared: 'レンジだけ' },
]

/** こだわり条件ごとの言い訳。どれが出るかは料理ごとに固定 */
const EXCUSES: Record<FilterId, ((facts: ExcuseFacts) => string)[]> = {
  knife: [
    (f) => `安心！包丁は使いません（※代わりに${f.knife}）`,
    (f) => `包丁はしまったままでOK！（※${f.knife}。包丁ではないのでセーフ♪）`,
  ],
  fire: [
    (f) => `コンロの火はつけません！（※${f.fire}だけです♪）`,
    (f) => `火を使わないから夏でもラクちん♪（※${f.fire}ので、火というより「熱」です）`,
  ],
  fast: [
    (f) => `実質5分！（※${f.wait}は放置なのでカウントしていません♪）`,
    (f) => `手を動かすのは体感5分！（※${f.wait}は「待ち時間」です♪）`,
  ],
  dishes: [
    (f) => `洗い物は実質お皿1枚！（※${f.gear}は「設備」なので数えていません♪）`,
    (f) => `シンクはすっきり！（※${f.gear}は、そもそもシンクに入りません♪）`,
  ],
  microwave: [
    (f) => `レンジだけで完結！（※ここでいうレンジとは${f.range}のことです♪）`,
    (f) => `ぜんぶレンジにおまかせ！（※${f.range}も、広い意味ではレンジです♪）`,
  ],
}

export const buildExcuse = (filter: FilterId, recipe: Recipe) =>
  pick(EXCUSES[filter], `${filter}:${recipe.id}`)(recipe.excuse)

export const LOADING_MESSAGES = [
  ['ズボラなレシピを探索中…🍳', '一番カンタンな手順を計算中…✨'],
  ['洗い物が少ない順に並べかえ中…🫧', 'やる気1%でいけるか確認中…🛋️'],
  ['レンジのごきげんを確認中…📦', 'いちばんラクなやつを選んでます…🍚'],
]
