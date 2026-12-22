/** 「約72時間」「約8,760時間」のような所要時間を、時間数にする */
export function hoursOf(time: string): number {
  const match = time.match(/^約([\d,]+)時間$/)
  if (!match) throw new Error(`所要時間の書き方が読めません: ${time}`)
  return Number(match[1].replaceAll(',', ''))
}

const number = new Intl.NumberFormat('ja-JP')

/** 合計時間の表示 */
export const formatHours = (hours: number) => `${number.format(hours)}時間`

/** 残り時間を「71時間59分59秒」にする */
export function formatRemaining(ms: number): string {
  const seconds = Math.max(0, Math.ceil(ms / 1000))
  const pad = (value: number) => String(value).padStart(2, '0')
  return `${number.format(Math.floor(seconds / 3600))}時間${pad(Math.floor(seconds / 60) % 60)}分${pad(seconds % 60)}秒`
}
