import { prepOf } from '../data/ingredients'
import type { Recipe } from '../types'
import { hash } from './hash'

/** 定番にない食材（うまい棒など）の下ごしらえ */
const CUSTOM_PREPS = [
  'すり鉢で1時間、粉になるまですってから',
  '薄切りにして、天日で3日干してから',
  '粗塩にうずめて、一晩寝かせてから',
  '麻布に包んで、30kgの重石で水分を抜いてから',
  '桜のチップで6時間いぶしてから',
  '裏ごしを3回くり返してから',
]

/** 同じSTEPの2つ目・3つ目の食材を合流させる一言 */
const FOLLOWERS = ['そこへいっしょに加えます', '最後に重ねて仕上げます']

/** 1つのSTEPで1行ずつ説明する食材の数。残りは最後の1行にまとめる */
const DETAILED_PER_STEP = 3

export interface StepUsage {
  names: string[]
  text: string
}

/** 食材を入力順にSTEP 1→2→3→1…と割りふる */
export const stepOf = (index: number) => index % 3

/** 入力された食材を全部、どれかのSTEPで料理に組み込む */
export function buildUsage(recipe: Recipe, ingredients: string[]): [StepUsage[], StepUsage[], StepUsage[]] {
  const forStep = (step: number): StepUsage[] => {
    const names = ingredients.filter((_, index) => stepOf(index) === step)
    const lines = names.slice(0, DETAILED_PER_STEP).map((name, index) => {
      const preset = prepOf(name)
      const prep = preset ?? CUSTOM_PREPS[(hash(recipe.id) + step + index * 3) % CUSTOM_PREPS.length]
      // 2つ目以降も同じ文の終わり方が続かないように、合流のさせ方を変える
      const text = index === 0 ? `${prep}、${recipe.addTo[step]}♪` : `${prep}、${FOLLOWERS[index - 1]}♪`
      return { names: [name], text: `${name}は、${text}` }
    })
    const rest = names.slice(DETAILED_PER_STEP)
    if (rest.length > 0) {
      lines.push({ names: rest, text: `${rest.join('、')}も同じように、ひとつ残らず加えます♪` })
    }
    return lines
  }
  return [forStep(0), forStep(1), forStep(2)]
}
