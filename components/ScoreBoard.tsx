'use client'

export function ScoreBoard({ score, best, onNewGame }: { score: number; best: number; onNewGame: () => void }) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex gap-2">
        <div className="px-3 py-2 rounded-md bg-white/5 text-white/90">
          <div className="text-xs uppercase tracking-wide">Score</div>
          <div className="font-bold text-lg">{score}</div>
        </div>
        <div className="px-3 py-2 rounded-md bg-white/5 text-white/90">
          <div className="text-xs uppercase tracking-wide">Best</div>
          <div className="font-bold text-lg">{best}</div>
        </div>
      </div>
      <button
        onClick={onNewGame}
        className="px-3 py-2 rounded-md bg-amber-400 text-black font-semibold hover:bg-amber-300 transition-colors"
      >
        New Game
      </button>
    </div>
  )
}
