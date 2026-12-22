import { Download, Share2, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { dataUrlToFile, drawCard } from '../lib/card'
import { buildShareText } from '../lib/share'
import type { Recipe } from '../types'

interface Props {
  recipe: Recipe
  ingredients: string[]
  onClose: () => void
}

export function CardDialog({ recipe, ingredients, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [image, setImage] = useState<string | null>(null)
  const [failed, setFailed] = useState(false)
  const fileName = `zubora-meshi-${recipe.id}.png`

  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  useEffect(() => {
    let active = true
    drawCard(recipe, ingredients).then(
      (url) => active && setImage(url),
      () => active && setFailed(true),
    )
    return () => {
      active = false
    }
  }, [recipe, ingredients])

  // 画像つきで共有できるのは、主にスマホのブラウザ
  const shareData = useMemo(() => {
    if (!image) return null
    const data = { files: [dataUrlToFile(image, fileName)], text: buildShareText(recipe, ingredients) }
    return navigator.canShare?.(data) ? data : null
  }, [image, fileName, recipe, ingredients])

  const button =
    'flex min-h-13 items-center justify-center gap-2 rounded-full px-6 font-pop active:translate-y-1'

  return (
    <dialog
      ref={dialog}
      aria-labelledby="card-heading"
      onClose={onClose}
      onClick={(event) => event.target === dialog.current && dialog.current.close()}
      className="m-auto w-[min(56rem,calc(100vw-1.5rem))] rounded-[2rem] bg-cream p-0 text-ink backdrop:bg-ink/60"
    >
      <div className="p-4 sm:p-7">
        <div className="flex items-center justify-between">
          <h2 id="card-heading" className="font-pop text-xl">
            画像カード
          </h2>
          <button
            type="button"
            aria-label="とじる"
            onClick={() => dialog.current?.close()}
            className="grid size-11 place-items-center rounded-full"
          >
            <X aria-hidden className="size-6" strokeWidth={3} />
          </button>
        </div>
        <div className="mt-2 grid aspect-[16/9] place-items-center overflow-hidden rounded-2xl bg-peach">
          {image ? (
            <img
              src={image}
              alt={`${recipe.name}の結果カード。調理時間は${recipe.time}`}
              className="w-full"
            />
          ) : (
            <p role="status" className="px-4 text-center font-bold">
              {failed
                ? 'このブラウザでは画像を作れませんでした。「Xでシェアする」を使ってね'
                : '盛りつけ中…🍽️'}
            </p>
          )}
        </div>
        {image && (
          <>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a href={image} download={fileName} className={`${button} bg-orange`}>
                <Download aria-hidden className="size-5" strokeWidth={3} />
                画像を保存する
              </a>
              {shareData && (
                <button
                  type="button"
                  // 共有メニューを閉じただけでも拒否扱いになるので、何も出さない
                  onClick={() => navigator.share(shareData).catch(() => {})}
                  className={`${button} bg-ink text-white`}
                >
                  <Share2 aria-hidden className="size-5" strokeWidth={3} />
                  画像つきでシェアする
                </button>
              )}
            </div>
            <p className="mt-3 text-center text-sm font-bold">
              保存した画像をXの投稿に付けると、文字だけより目立ちます♪
            </p>
          </>
        )}
      </div>
    </dialog>
  )
}
