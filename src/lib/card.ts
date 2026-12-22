import type { Recipe } from '../types'

const WIDTH = 1200
const HEIGHT = 675
const POP = '"Mochiy Pop One", "Hiragino Maru Gothic ProN", sans-serif'
const MARU = '"Zen Maru Gothic", "Hiragino Maru Gothic ProN", Meiryo, sans-serif'
const INK = '#47291a'
const RECEIPT_ITEMS = 6

/** 幅に収まるように折り返す。2行を超える分は「…」で切る */
export function wrapLines(
  text: string,
  maxWidth: number,
  measure: (text: string) => number,
  maxLines = 2,
): string[] {
  const lines: string[] = []
  let line = ''
  // \u200b は「ここで改行してよい」の印。優先して使う
  const chunks =
    text.includes('\u200b') && measure(text) > maxWidth
      ? text.split('\u200b')
      : [text.replaceAll('\u200b', '')]
  for (const [index, chunk] of chunks.entries()) {
    if (index > 0) {
      lines.push(line)
      line = ''
    }
    for (const char of chunk) {
      if (line && measure(line + char) > maxWidth) {
        // 行頭に来ると見苦しい文字は、前の行にぶら下げる
        if (/[♪！？、。）」』ー〜]/.test(char)) {
          line += char
          continue
        }
        lines.push(line)
        line = ''
      }
      line += char
    }
  }
  if (line) lines.push(line)
  if (lines.length <= maxLines) return lines
  return [...lines.slice(0, maxLines - 1), `${lines[maxLines - 1].slice(0, -1)}…`]
}

/** 結果を1枚の画像（PNGのdata URL）にする */
export async function drawCard(recipe: Recipe, ingredients: string[]): Promise<string> {
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('この環境では画像を作れません')

  const shown = recipe.shopping.slice(0, RECEIPT_ITEMS)
  const rest = recipe.shopping.length - shown.length
  const everyText = [
    recipe.cuteTitle,
    recipe.name,
    recipe.time,
    ...ingredients,
    ...shown.flatMap((item) => [item.name, item.amount]),
    '冷蔵庫の「」を入れたらほか…調理時間ちょっと買い足すもの♪あと点秒速ズボラめし#0123456789',
  ].join('')
  // 日本語フォントは文字ごとに分割配信されるので、使う文字を渡して先に読み込む。失敗しても標準フォントで描く
  await Promise.allSettled([
    document.fonts.load(`40px ${POP}`, everyText),
    document.fonts.load(`700 30px ${MARU}`, everyText),
    document.fonts.load(`900 30px ${MARU}`, everyText),
  ])

  const measure = (value: string) => ctx.measureText(value).width
  const text = (
    value: string,
    x: number,
    y: number,
    font: string,
    color = INK,
    align: CanvasTextAlign = 'left',
  ) => {
    ctx.font = font
    ctx.fillStyle = color
    ctx.textAlign = align
    ctx.fillText(value, x, y)
  }
  /** 幅に収まるまで文字を小さくする */
  const fit = (value: string, max: number, size: number, weight: string, family: string) => {
    let current = size
    do ctx.font = `${weight} ${current}px ${family}`
    while (measure(value) > max && --current > 14)
    return ctx.font
  }

  ctx.fillStyle = '#ffc79a'
  ctx.fillRect(0, 0, WIDTH, HEIGHT)
  ctx.textBaseline = 'alphabetic'

  // 左：入れた食材と、提案された料理
  const left = 56
  const leftWidth = 640
  ctx.font = `700 27px ${MARU}`
  const names = ingredients.slice(0, 4).join('、') + (ingredients.length > 4 ? ' ほか' : '')
  wrapLines(`冷蔵庫の「${names}」を入れたら…`, leftWidth, measure).forEach((line, index) =>
    text(line, left, 74 + index * 38, `700 27px ${MARU}`),
  )

  const plateX = left + 118
  const plateY = 260
  const disc = (y: number, radius: number, color: string) => {
    ctx.fillStyle = color
    ctx.beginPath()
    ctx.arc(plateX, y, radius, 0, Math.PI * 2)
    ctx.fill()
  }
  disc(plateY + 8, 118, '#e9a26c')
  disc(plateY, 118, '#ffffff')
  disc(plateY, 100, '#fff8e8')
  ctx.textBaseline = 'middle'
  text(
    recipe.emoji,
    plateX,
    plateY + 6,
    `108px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`,
    INK,
    'center',
  )
  ctx.textBaseline = 'alphabetic'

  const timeX = left + 270
  text('調理時間', timeX, 232, `900 30px ${MARU}`)
  text(recipe.time, timeX, 308, fit(recipe.time, leftWidth - 270, 66, '400', POP))

  ctx.font = `400 46px ${POP}`
  const title = wrapLines(recipe.cuteTitle, leftWidth, measure)
  title.forEach((line, index) => text(line, left, 450 + index * 58, `400 46px ${POP}`))
  text(recipe.name, left, 450 + title.length * 58 - 6, fit(recipe.name, leftWidth, 30, '900', MARU))
  text('#秒速ズボラめし', left, HEIGHT - 36, `400 27px ${POP}`, '#8a3a08')

  // 右：買い足すもののレシート
  const [x, y, width, height] = [752, 44, 396, 587]
  const zig = 11
  ctx.fillStyle = '#ffffff'
  ctx.beginPath()
  ctx.moveTo(x, y + zig)
  for (let i = 0; i < width / (zig * 2); i++) {
    ctx.lineTo(x + zig * (2 * i + 1), y)
    ctx.lineTo(x + zig * (2 * i + 2), y + zig)
  }
  ctx.lineTo(x + width, y + height - zig)
  for (let i = width / (zig * 2); i > 0; i--) {
    ctx.lineTo(x + zig * (2 * i - 1), y + height)
    ctx.lineTo(x + zig * (2 * i - 2), y + height - zig)
  }
  ctx.fill()

  text('ちょっと買い足すもの♪', x + width / 2, y + 66, `400 26px ${POP}`, '#b04a0c', 'center')
  shown.forEach((item, index) => {
    const top = y + 134 + index * 64
    ctx.font = `900 25px ${MARU}`
    const nameWidth = width - 56 - measure(item.amount) - 16
    text(item.amount, x + width - 28, top, ctx.font, '#b04a0c', 'right')
    text(item.name, x + 28, top, fit(item.name, nameWidth, 25, '700', MARU))
  })
  if (rest > 0) text(`…あと${rest}点！`, x + width / 2, y + height - 34, `900 25px ${MARU}`, INK, 'center')

  return canvas.toDataURL('image/png')
}

/** スマホの共有メニューに渡すためのファイル */
export function dataUrlToFile(dataUrl: string, name: string): File {
  const bytes = Uint8Array.from(atob(dataUrl.split(',')[1]), (char) => char.charCodeAt(0))
  return new File([bytes], name, { type: 'image/png' })
}
