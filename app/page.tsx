'use client'
import { useEffect, useMemo, useRef, useState } from 'react'
import { GameBoard } from '@/components/GameBoard'
import { ScoreBoard } from '@/components/ScoreBoard'
import { Direction, GameState, addRandomTile, canMoveAny, createEmptyGrid, hasWon, initialGame, move } from '@/lib/gameLogic'
import { loadState, saveState } from '@/lib/storage'

const MOVE_DELAY = 110

export default function HomePage() {
  const [state, setState] = useState<GameState>(() => {
    const saved = loadState()
    return saved ?? initialGame()
  })
  const animatingRef = useRef(false)

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, Direction> = {
        ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
        w: 'up', s: 'down', a: 'left', d: 'right'
      }
      const dir = map[e.key]
      if (!dir) return
      e.preventDefault()
      handleMove(dir)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [state])

  // touch/swipe
  const touchStart = useRef<{x:number;y:number}|null>(null)
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.changedTouches[0]
    touchStart.current = { x: t.clientX, y: t.clientY }
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touchStart.current.x
    const dy = t.clientY - touchStart.current.y
    const ax = Math.abs(dx), ay = Math.abs(dy)
    let dir: Direction | null = null
    if (Math.max(ax, ay) < 24) return
    if (ax > ay) dir = dx > 0 ? 'right' : 'left'
    else dir = dy > 0 ? 'down' : 'up'
    if (dir) handleMove(dir)
  }

  const handleMove = (dir: Direction) => {
    if (animatingRef.current || state.over) return
    const result = move(state.grid, dir)
    if (!result.moved) return // no new tile if invalid move
    animatingRef.current = true
    const newScore = state.score + result.scoreDelta
    const nextGrid = addRandomTile(result.grid)
    const nextState: GameState = {
      grid: nextGrid,
      score: newScore,
      best: Math.max(state.best, newScore),
      won: state.won || hasWon(nextGrid),
      over: !canMoveAny(nextGrid)
    }
    setState(nextState)
    setTimeout(() => { animatingRef.current = false }, MOVE_DELAY)
  }

  const onNewGame = () => setState(prev => ({ ...initialGame(), best: prev.best }))

  return (
    <main className="flex flex-col items-center justify-start min-h-dvh px-4 py-8 select-none" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
      <div className="w-full max-w-[520px]">
        <h1 className="text-center text-3xl font-bold tracking-tight">2048</h1>
        <p className="text-center text-sm text-white/60 mb-4">Futuristic theme · Smooth animations · PWA</p>
        <ScoreBoard
          score={state.score}
          best={state.best}
          onNewGame={onNewGame}
        />
        <GameBoard grid={state.grid} won={state.won} over={state.over} />
        {state.won && (
          <p className="mt-3 text-center text-amber-300">You made 2048! Keep going if you like.</p>
        )}
        {state.over && (
          <p className="mt-3 text-center text-red-300">No more moves. Try again!</p>
        )}
      </div>
    </main>
  )
}
