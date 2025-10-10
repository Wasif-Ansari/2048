'use client'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { Tile } from './Tile'

export function GameBoard({ grid, won, over }: { grid: number[][]; won?: boolean; over?: boolean }) {
  const flat = grid.flat()
  return (
    <div className="relative mx-auto" style={{ width: 'min(92vw, 520px)' }}>
      <div className="relative aspect-square rounded-2xl board-shadow" style={{ background: '#1E1E1E' }}>
        {/* Empty cell background grid */}
        <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-3 p-3">
          {Array.from({ length: 16 }).map((_, i) => (
            <div key={`bg-${i}`} className="rounded-lg" style={{ background: '#2C2C2C' }} />
          ))}
        </div>
        {/* Tiles */}
        <LayoutGroup>
          <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 gap-3 p-3">
            {flat.map((v, i) => (
              <Tile key={`t-${i}-${v}`} value={v} idx={`tile-${i}`} />
            ))}
          </div>
        </LayoutGroup>
        {(won || over) && (
          <div className="absolute inset-0 rounded-2xl flex items-center justify-center bg-black/40">
            <div className="px-5 py-3 rounded-lg bg-white/10 backdrop-blur text-white font-semibold">
              {won ? 'You Win!' : 'Game Over'}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
