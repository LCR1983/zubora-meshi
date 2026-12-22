import { Plus, X } from 'lucide-react'
import type { KeyboardEvent } from 'react'
import { PRESET_NAMES } from '../data/ingredients'

interface Props {
  ingredients: string[]
  draft: string
  onDraftChange: (draft: string) => void
  onAdd: (text: string) => void
  onRemove: (name: string) => void
}

export function CustomIngredientInput({ ingredients, draft, onDraftChange, onAdd, onRemove }: Props) {
  const custom = ingredients.filter((name) => !PRESET_NAMES.includes(name))

  const commit = () => {
    onAdd(draft)
    onDraftChange('')
  }

  const handleChange = (value: string, composing: boolean) => {
    // カンマを打ったらその場でタグにする。日本語の変換中は確定を待つ
    if (!composing && /[,、，]/.test(value)) {
      const parts = value.split(/[,、，]/)
      onAdd(parts.slice(0, -1).join(','))
      onDraftChange(parts.at(-1) ?? '')
      return
    }
    onDraftChange(value)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    // 変換を確定するEnterでは追加しない（keyCode 229 はSafari向け）
    if (event.key !== 'Enter' || event.nativeEvent.isComposing || event.keyCode === 229) return
    event.preventDefault()
    commit()
  }

  return (
    <section>
      <label htmlFor="custom-ingredient" className="font-pop text-lg">
        ほかにもある？
      </label>
      <p id="custom-hint" className="text-sm">
        うまい棒でもプロテインでも、なんでもOK。Enterかカンマで追加できます
      </p>
      <div className="mt-2 flex gap-2">
        <input
          id="custom-ingredient"
          type="text"
          value={draft}
          placeholder="例：うまい棒"
          autoComplete="off"
          enterKeyHint="done"
          aria-describedby="custom-hint"
          onChange={(event) =>
            handleChange(event.target.value, (event.nativeEvent as InputEvent).isComposing)
          }
          onCompositionEnd={(event) => handleChange(event.currentTarget.value, false)}
          onKeyDown={handleKeyDown}
          className="min-h-13 w-full min-w-0 flex-1 rounded-2xl border-2 border-ink bg-white px-4 text-base font-bold placeholder:font-medium placeholder:text-ink-soft"
        />
        <button
          type="button"
          onClick={commit}
          className="flex min-h-13 shrink-0 items-center gap-1 rounded-2xl border-2 border-ink bg-lemon px-4 font-black active:scale-95"
        >
          <Plus aria-hidden className="size-5" strokeWidth={3} />
          追加
        </button>
      </div>
      {custom.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2">
          {custom.map((name) => (
            <li key={name} className="max-w-full">
              <button
                type="button"
                onClick={() => onRemove(name)}
                aria-label={`${name}を取りのぞく`}
                className="flex min-h-11 max-w-full items-center gap-1.5 rounded-full border-2 border-ink bg-orange px-3.5 font-bold"
              >
                <span className="truncate">{name}</span>
                <X aria-hidden className="size-4 shrink-0" strokeWidth={3} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
