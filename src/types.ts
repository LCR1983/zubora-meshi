export type FilterId = 'knife' | 'fire' | 'fast' | 'dishes' | 'microwave'

export interface ShoppingItem {
  name: string
  amount: string
}

export interface Step {
  /** 手順そのもの（狂気） */
  text: string
  /** 手順のあとに添える、ゆるい一言 */
  aside: string
}

/** こだわり条件の言い訳に差し込む、料理ごとの「実態」。文の途中に入るので句点は付けない */
export interface ExcuseFacts {
  /** 「代わりに◯◯」：包丁の代わりに何をするか */
  knife: string
  /** 「◯◯」：火の代わりに何をするか */
  fire: string
  /** 「◯◯はカウントしていません」：数えない時間（名詞句） */
  wait: string
  /** 「◯◯は設備なので数えません」：洗い物の実態（名詞句） */
  gear: string
  /** 「レンジ＝◯◯」：レンジと言い張る加熱設備（名詞句） */
  range: string
}

export interface Recipe {
  id: string
  /** 結果画面で最初に見せる、時短レシピ風のゆるい名前。長い語には改行してよい位置に \u200b を入れる */
  cuteTitle: string
  /** 実在する料理名 */
  name: string
  nativeName: string
  emoji: string
  flag: string
  origin: string
  /** シェア文で「調理時間◯◯の△△『料理名』」の△△に入る */
  genre: string
  /** 実際の所要時間の目安。「約8,760時間」のように必ず時間で書く（寝かせる日数は1日24時間で足す） */
  time: string
  /** 食材とのマッチング用タグ（src/data/ingredients.ts の名前と揃える） */
  tags: string[]
  /** 先頭3つがシェア文に使われるので、ヤバい順に並べる */
  shopping: ShoppingItem[]
  steps: [Step, Step, Step]
  /** 入力された食材を各STEPで料理に組み込む作業。「◯◯は、（下ごしらえ）、」に続き「〜ます」で終える */
  addTo: [string, string, string]
  advice: string
  /** ガチ解説。ここだけは真面目に、事実だけを書く */
  history: string[]
  searchQuery: string
  /** history の確認に使ったページ。画面には出さない */
  sources?: string[]
  excuse: ExcuseFacts
}
