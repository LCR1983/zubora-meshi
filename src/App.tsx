import { useEffect, useMemo, useRef, useState } from 'react'
import { InputScreen } from './components/InputScreen'
import { LoadingScreen } from './components/LoadingScreen'
import { NO_NEWS } from './components/NewsList'
import { ResultScreen } from './components/ResultScreen'
import { RewardScreen } from './components/RewardScreen'
import { ZukanScreen } from './components/ZukanScreen'
import { canonicalName } from './data/ingredients'
import { RECIPES } from './data/recipes'
import { loadCooking, saveCooking } from './lib/cooking'
import type { Cooking } from './lib/cooking'
import { matchRecipe, rerollRecipe } from './lib/match'
import { rankOf, totalHours } from './lib/rank'
import { addFound, countFound, isUnlocked, loadFound, saveFound, unlockHint } from './lib/zukan'
import type { FilterId, Recipe } from './types'

const LOADING_MS = 800

type Screen = 'input' | 'loading' | 'result' | 'zukan' | 'zukan-detail' | 'reward' | 'cooking'

/** カンマ・読点・改行で区切り、空や重複を取りのぞく */
const parseIngredients = (text: string) =>
  text
    .split(/[,、，\n]/)
    .map((part) => canonicalName([...part.trim()].slice(0, 20).join('')))
    .filter(Boolean)

const merge = (current: string[], added: string[]) => [...new Set([...current, ...added])]

export default function App() {
  const [screen, setScreen] = useState<Screen>('input')
  const [ingredients, setIngredients] = useState<string[]>([])
  const [draft, setDraft] = useState('')
  const [filters, setFilters] = useState<FilterId[]>([])
  const [seenIds, setSeenIds] = useState<string[]>([])
  const [needsIngredient, setNeedsIngredient] = useState(false)
  const [found, setFound] = useState(loadFound)
  const [news, setNews] = useState(NO_NEWS)
  const [cooking, setCooking] = useState(loadCooking)
  const [zukanId, setZukanId] = useState<string | null>(null)
  const [viewingId, setViewingId] = useState<string | null>(null)
  const [zukanBack, setZukanBack] = useState<'input' | 'result'>('input')
  const timer = useRef<number | undefined>(undefined)

  const recipe = useMemo(() => RECIPES.find((item) => item.id === seenIds.at(-1)), [seenIds])

  const foundCount = useMemo(() => countFound(RECIPES, found), [found])
  const unlocked = isUnlocked(foundCount)

  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => {
    // 新しいブラウザのscrollToはPromiseを返すので、effectの戻り値にしない
    // 図鑑の詳細から戻ったときは、見ていた料理の位置に図鑑側で合わせる
    if (screen === 'zukan' && zukanId) return
    window.scrollTo(0, 0)
  }, [screen, zukanId])

  const addIngredients = (text: string) => {
    const added = parseIngredients(text)
    if (added.length > 0) setNeedsIngredient(false)
    setIngredients((current) => merge(current, added))
  }

  const toggleIngredient = (name: string) => {
    setNeedsIngredient(false)
    setIngredients((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    )
  }

  const toggleFilter = (id: FilterId) =>
    setFilters((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]))

  const reveal = (next: Recipe, seen: string[]) => {
    setScreen('loading')
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const nextFound = addFound(found, next.id)
      saveFound(nextFound)
      setFound(nextFound)
      const nextCount = countFound(RECIPES, nextFound)
      const before = rankOf(totalHours(RECIPES, found))
      const after = rankOf(totalHours(RECIPES, nextFound))
      setNews({
        unlocked: !unlocked && isUnlocked(nextCount),
        promotedTo: after === before ? null : after,
        completed: foundCount < RECIPES.length && nextCount === RECIPES.length,
      })
      setSeenIds([...seen, next.id])
      setScreen('result')
    }, LOADING_MS)
  }

  const search = () => {
    // 入力欄に書きかけの食材があれば、それも入れてあげる
    const all = merge(ingredients, parseIngredients(draft))
    if (all.length === 0) {
      setNeedsIngredient(true)
      return
    }
    setIngredients(all)
    setDraft('')
    reveal(matchRecipe(RECIPES, all), [])
  }

  const reroll = () => {
    // 全部見終わったら、いまの1品だけ覚えて2周目に入る
    const seen = seenIds.length >= RECIPES.length ? seenIds.slice(-1) : seenIds
    reveal(
      rerollRecipe(RECIPES, seen, ingredients, (id) => id in found),
      seen,
    )
  }

  const openZukan = (from: 'input' | 'result') => {
    setZukanBack(from)
    setZukanId(null)
    setScreen('zukan')
  }

  const updateCooking = (next: Cooking | null) => {
    saveCooking(next)
    setCooking(next)
  }
  const cookingRecipe = RECIPES.find((item) => item.id === cooking?.recipeId)
  const cook = {
    current: cooking && cookingRecipe ? { recipe: cookingRecipe, cooking } : null,
    onStart: (target: Recipe) => updateCooking({ recipeId: target.id, startedAt: Date.now() }),
    onStop: () => updateCooking(null),
  }

  const openReward = () => {
    setZukanId(null)
    setScreen('reward')
  }

  if (screen === 'reward') return <RewardScreen onBack={() => setScreen('zukan')} />

  if (screen === 'zukan') {
    return (
      <ZukanScreen
        recipes={RECIPES}
        found={found}
        returnTo={zukanId}
        onOpen={(id) => {
          setZukanId(id)
          setScreen('zukan-detail')
        }}
        onOpenReward={openReward}
        onBack={() => setScreen(zukanBack)}
      />
    )
  }

  // 調理中のお知らせから開いた画面。「やめる」を押しても料理は表示したままにする
  const viewing = RECIPES.find((item) => item.id === viewingId)
  if (screen === 'cooking' && viewing) {
    return (
      <ResultScreen
        recipe={viewing}
        ingredients={[]}
        filters={[]}
        from="cooking"
        cook={cook}
        onBack={() => setScreen('input')}
      />
    )
  }

  const zukanRecipe = RECIPES.find((item) => item.id === zukanId)
  if (screen === 'zukan-detail' && zukanRecipe) {
    return (
      <ResultScreen
        recipe={zukanRecipe}
        ingredients={[]}
        filters={[]}
        from="zukan"
        cook={cook}
        onBack={() => setScreen('zukan')}
      />
    )
  }

  if (screen === 'loading') return <LoadingScreen durationMs={LOADING_MS} />

  if (screen === 'result' && recipe) {
    return (
      <ResultScreen
        key={recipe.id}
        recipe={recipe}
        ingredients={ingredients}
        filters={filters}
        news={news}
        cook={cook}
        hint={unlockHint(foundCount)}
        onReroll={reroll}
        onOpenZukan={() => openZukan('result')}
        zukanUnlocked={unlocked}
        onOpenReward={openReward}
        onBack={() => setScreen('input')}
      />
    )
  }

  return (
    <InputScreen
      ingredients={ingredients}
      draft={draft}
      filters={filters}
      needsIngredient={needsIngredient}
      onDraftChange={setDraft}
      onAdd={addIngredients}
      onToggleIngredient={toggleIngredient}
      onToggleFilter={toggleFilter}
      onSearch={search}
      cooking={cook.current}
      onOpenCooking={() => {
        if (!cook.current) return
        setViewingId(cook.current.recipe.id)
        setScreen('cooking')
      }}
      zukan={
        unlocked ? { count: foundCount, total: RECIPES.length, onOpen: () => openZukan('input') } : undefined
      }
    />
  )
}
