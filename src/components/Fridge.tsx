import { SHELVES } from '../data/ingredients'

/** 冷凍室のドアに貼ってある、時短レシピアプリっぽいマグネット */
const MAGNETS = [
  { text: 'レンジでチン！', style: 'bg-lemon -rotate-4 rounded-full' },
  { text: '洗い物ゼロ！', style: 'bg-white rotate-3 rounded-xl' },
  { text: 'やる気1%でもOK♪', style: 'bg-peach -rotate-2 rounded-full' },
  { text: '3分でできちゃう⏰', style: 'bg-white rotate-2 rounded-2xl' },
]

interface Props {
  selected: string[]
  onToggle: (name: string) => void
  zukan?: { count: number; total: number; onOpen: () => void }
}

export function Fridge({ selected, onToggle, zukan }: Props) {
  return (
    <section aria-labelledby="fridge-heading">
      <div className="rounded-[2.5rem] border-4 border-mint-deep bg-mint p-3 sm:p-4">
        <div className="relative px-4 pt-3 pb-6 sm:px-5">
          <h2 id="fridge-heading" className="font-pop text-xl sm:text-2xl">
            冷蔵庫になにがある？
          </h2>
          <ul className="mt-4 flex max-w-[24rem] flex-wrap gap-x-3 gap-y-3 pr-6">
            {MAGNETS.map((magnet) => (
              <li
                key={magnet.text}
                className={`px-3.5 py-1 text-sm font-black shadow-[2px_3px_0_rgb(29_107_82/0.35)] ${magnet.style}`}
              >
                {magnet.text}
              </li>
            ))}
            {zukan && (
              <li>
                <button
                  type="button"
                  onClick={zukan.onOpen}
                  className="min-h-11 rotate-1 rounded-xl border-2 border-ink bg-orange px-4 font-pop text-sm shadow-[2px_3px_0_rgb(29_107_82/0.35)] active:scale-95"
                >
                  📖 図鑑 {zukan.count}/{zukan.total}
                </button>
              </li>
            )}
          </ul>
          <span aria-hidden className="absolute right-3 bottom-5 h-20 w-3.5 rounded-full bg-mint-deep" />
        </div>

        <div className="overflow-hidden rounded-[1.75rem] border-4 border-mint-deep bg-cream">
          {SHELVES.map((shelf) => (
            <fieldset
              key={shelf.label}
              className="border-b-[6px] border-mint px-3 pt-3 pb-3.5 last:border-b-0 sm:px-5"
            >
              <legend className="float-left mb-2 w-full text-sm font-black text-mint-deep">
                {shelf.label}
              </legend>
              <div className="clear-both flex flex-wrap gap-2">
                {shelf.items.map((item) => {
                  const active = selected.includes(item.name)
                  return (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onToggle(item.name)}
                      className={`flex min-h-11 items-center gap-1.5 rounded-full border-2 px-3.5 font-bold transition-transform active:scale-95 ${
                        active ? 'border-ink bg-orange' : 'border-peach bg-white hover:border-orange'
                      }`}
                    >
                      <span aria-hidden>{item.emoji}</span>
                      {item.name}
                    </button>
                  )
                })}
              </div>
            </fieldset>
          ))}
        </div>
      </div>
      <div aria-hidden className="mx-auto flex w-3/4 justify-between">
        <span className="h-4 w-14 rounded-b-xl bg-mint-deep" />
        <span className="h-4 w-14 rounded-b-xl bg-mint-deep" />
      </div>
    </section>
  )
}
