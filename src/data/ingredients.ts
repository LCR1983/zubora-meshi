export interface Ingredient {
  name: string
  emoji: string
  /** 手順に組み込むときの、無駄に手の込んだ下ごしらえ。「〜から」で終える */
  prep: string
  /** 自由入力されたときに同じ食材とみなす表記 */
  aliases?: string[]
}

export interface Shelf {
  label: string
  items: Ingredient[]
}

/** 冷蔵庫の棚ごとの定番食材 */
export const SHELVES: Shelf[] = [
  {
    label: 'お肉・加工品',
    items: [
      {
        name: '豚こま',
        prep: '1枚ずつ広げて塩をすり込み、一晩寝かせてから',
        emoji: '🐷',
        aliases: ['豚肉', '豚こま切れ', '豚バラ'],
      },
      {
        name: '鶏むね肉',
        prep: '皮と身を離し、繊維を1本ずつほぐしてから',
        emoji: '🐔',
        aliases: ['鶏肉', 'とりむね', '鶏胸肉', '鶏もも肉'],
      },
      {
        name: 'ひき肉',
        prep: '粘りが出るまで素手で40分練ってから',
        emoji: '🥩',
        aliases: ['挽き肉', '挽肉', '合い挽き肉'],
      },
      {
        name: 'ウインナー',
        prep: 'たこさんに飾り切りして、足を8本そろえてから',
        emoji: '🌭',
        aliases: ['ソーセージ', 'ウィンナー'],
      },
      { name: 'ベーコン', prep: '桜のチップで3時間いぶし直してから', emoji: '🥓' },
      { name: '卵', prep: '卵黄だけを塩に3日漬けてから', emoji: '🥚', aliases: ['たまご', '玉子', 'タマゴ'] },
    ],
  },
  {
    label: 'やさい',
    items: [
      { name: 'もやし', prep: 'ひげ根を1本ずつピンセットで取ってから', emoji: '🌱', aliases: ['モヤシ'] },
      { name: 'キャベツ', prep: '芯をくり抜き、葉を1枚ずつ蒸してから', emoji: '🥬', aliases: ['きゃべつ'] },
      { name: 'レタス', prep: '葉脈をぜんぶ手で外してから', emoji: '🥗' },
      {
        name: 'トマト',
        prep: '湯むきして種を取り、天日で3日干してから',
        emoji: '🍅',
        aliases: ['ミニトマト', 'プチトマト'],
      },
      {
        name: '玉ねぎ',
        prep: '弱火で4時間、あめ色になるまで炒めてから',
        emoji: '🧅',
        aliases: ['たまねぎ', 'タマネギ', '玉葱'],
      },
      {
        name: '長ねぎ',
        prep: '絹糸くらいの細さに裂いてから',
        emoji: '🌿',
        aliases: ['ねぎ', 'ネギ', '長ネギ'],
      },
      {
        name: 'にんじん',
        prep: '直径2cmの真ん丸に面取りしてから',
        emoji: '🥕',
        aliases: ['人参', 'ニンジン'],
      },
      {
        name: 'じゃがいも',
        prep: '2mm角にそろえて、3回水にさらしてから',
        emoji: '🥔',
        aliases: ['ジャガイモ', 'じゃが芋'],
      },
      { name: 'ピーマン', prep: '直火で真っ黒に焼いて、薄皮を手でむいてから', emoji: '🫑' },
      {
        name: 'しめじ',
        prep: '1本ずつ筆でほこりを払ってから',
        emoji: '🍄',
        aliases: ['きのこ', 'シメジ', 'しいたけ'],
      },
    ],
  },
  {
    label: 'とうふ・海のもの',
    items: [
      { name: '豆腐', prep: '髪の毛の細さに千切りしてから', emoji: '🧊', aliases: ['とうふ'] },
      { name: '納豆', prep: '1粒ずつ縦半分に割ってから', emoji: '🫘', aliases: ['なっとう'] },
      { name: '厚揚げ', prep: '6面を炭火で均等に焼いてから', emoji: '🟫', aliases: ['あつあげ'] },
      { name: '油揚げ', prep: '熱湯で7回油抜きしてから', emoji: '🦊', aliases: ['あぶらあげ', 'お揚げ'] },
      {
        name: 'ツナ缶',
        prep: '缶の油を1滴ずつこし分け、身を元の魚の形に組み直してから',
        emoji: '🐟',
        aliases: ['ツナ', 'シーチキン'],
      },
      { name: 'カニカマ', prep: '繊維を1本ずつほどいて編み直してから', emoji: '🦀', aliases: ['かにかま'] },
      { name: 'ちくわ', prep: '穴の内側を和紙でふき清めてから', emoji: '🍢', aliases: ['竹輪'] },
      {
        name: 'わかめ',
        prep: '塩を抜いて、1枚ずつ木の板に貼って干してから',
        emoji: '🌊',
        aliases: ['ワカメ'],
      },
      { name: 'もずく', prep: '1本ずつ長さをそろえてから', emoji: '🥣' },
    ],
  },
  {
    label: 'ごはん・パン・めん',
    items: [
      {
        name: '白米',
        prep: '割れた粒を取りのぞき、ひと粒ずつみがいてから',
        emoji: '🍚',
        aliases: ['ご飯', 'ごはん', '米', 'お米'],
      },
      { name: '食パン', prep: '3日かけて乾かし、鬼おろしでひいてから', emoji: '🍞', aliases: ['パン'] },
      {
        name: 'パスタ',
        prep: 'ゆでて刻んで乾かし、セモリナ粉に戻してから',
        emoji: '🍝',
        aliases: ['スパゲッティ', 'スパゲティ'],
      },
      { name: '冷凍うどん', prep: '解凍して、足で30分踏み直してから', emoji: '🍜', aliases: ['うどん'] },
    ],
  },
  {
    label: 'ちょい足し',
    items: [
      { name: 'キムチ', prep: '土に埋めた甕でもう3か月熟成させてから', emoji: '🌶️' },
      {
        name: 'チーズ',
        prep: '外皮を塩水でみがきながら60日熟成させてから',
        emoji: '🧀',
        aliases: ['とろけるチーズ', 'スライスチーズ'],
      },
      { name: 'バター', prep: '弱火で2時間かけて澄ましてから', emoji: '🧈' },
      {
        name: '牛乳',
        prep: '焦がさないように5時間、10分の1まで煮つめてから',
        emoji: '🥛',
        aliases: ['ミルク'],
      },
      {
        name: 'にんにく',
        prep: '60℃で3週間保温して、黒にんにくにしてから',
        emoji: '🧄',
        aliases: ['ニンニク'],
      },
      { name: 'ヨーグルト', prep: '麻布で2日間つるして水を切ってから', emoji: '🍶' },
    ],
  },
]

const ALL = SHELVES.flatMap((shelf) => shelf.items)
export const PRESET_NAMES = ALL.map((item) => item.name)

const EMOJI = new Map(ALL.map((item) => [item.name, item.emoji]))
export const emojiOf = (name: string) => EMOJI.get(name) ?? '✨'

const PREP = new Map(ALL.map((item) => [item.name, item.prep]))
/** 定番食材の下ごしらえ。自由入力の食材なら undefined */
export const prepOf = (name: string) => PREP.get(name)

const CANONICAL = new Map(
  ALL.flatMap((item) => [item.name, ...(item.aliases ?? [])].map((key) => [key, item.name] as const)),
)
/** 「ニンジン」→「にんじん」のように、定番食材なら棚の名前に寄せる */
export const canonicalName = (input: string) => CANONICAL.get(input) ?? input
