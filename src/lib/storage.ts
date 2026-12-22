/** localStorageの読み書き。保存できない環境（プライベートブラウズなど）でも、その場では遊べるようにする */
export function load(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

export function save(key: string, value: unknown) {
  try {
    if (value === null) localStorage.removeItem(key)
    else localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // 保存できなくても、開いているあいだの状態はメモリに残る
  }
}
