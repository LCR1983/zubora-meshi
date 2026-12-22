/** 文末の「♪」だけが次の行に落ちないように、直前の文字とくっつける（\u2060 は改行禁止の見えない文字） */
export const keepNote = (text: string) => text.replaceAll('♪', '\u2060♪')
