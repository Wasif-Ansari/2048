export type Grid = number[][] // 4x4, 0 means empty
export type Direction = 'up' | 'down' | 'left' | 'right'

export interface MoveResult {
  grid: Grid
  moved: boolean
  scoreDelta: number
}

export interface GameState {
  grid: Grid
  score: number
  best: number
  won: boolean
  over: boolean
}

export const SIZE = 4

export function createEmptyGrid(): Grid {
  return Array.from({ length: SIZE }, () => Array(SIZE).fill(0))
}

function randomEmptyCell(grid: Grid): [number, number] | null {
  const empties: Array<[number, number]> = []
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (grid[r][c] === 0) empties.push([r, c])
    }
  }
  if (empties.length === 0) return null
  return empties[Math.floor(Math.random() * empties.length)]
}

export function addRandomTile(grid: Grid): Grid {
  const cell = randomEmptyCell(grid)
  if (!cell) return grid
  const [r, c] = cell
  const value = Math.random() < 0.9 ? 2 : 4
  const copy = grid.map(row => row.slice())
  copy[r][c] = value
  return copy
}

export function initialGame(): GameState {
  let grid = createEmptyGrid()
  grid = addRandomTile(grid)
  grid = addRandomTile(grid)
  return { grid, score: 0, best: 0, won: false, over: false }
}

function rotateGrid(grid: Grid, times: number): Grid {
  // rotate 90deg clockwise 'times' times
  let g = grid.map(r => r.slice())
  for (let t = 0; t < times; t++) {
    const n: Grid = createEmptyGrid()
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        n[c][SIZE - 1 - r] = g[r][c]
      }
    }
    g = n
  }
  return g
}

function slideAndMergeRowLeft(row: number[]): { row: number[]; scoreDelta: number; moved: boolean } {
  const nums = row.filter(v => v !== 0)
  const result: number[] = []
  let scoreDelta = 0
  let moved = false
  for (let i = 0; i < nums.length; i++) {
    if (i < nums.length - 1 && nums[i] === nums[i + 1]) {
      const merged = nums[i] * 2
      result.push(merged)
      scoreDelta += merged
      i++ // skip next — merged once per move
    } else {
      result.push(nums[i])
    }
  }
  while (result.length < SIZE) result.push(0)
  // moved if different from original row
  if (!arraysEqual(row, result)) moved = true
  return { row: result, scoreDelta, moved }
}

function arraysEqual(a: number[], b: number[]) {
  if (a.length !== b.length) return false
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false
  return true
}

export function move(grid: Grid, dir: Direction): MoveResult {
  // Normalize: perform as left move by rotating
  let times = 0
  if (dir === 'up') times = 3
  if (dir === 'right') times = 2
  if (dir === 'down') times = 1
  const rotated = rotateGrid(grid, times)

  let moved = false
  let scoreDelta = 0
  const newGrid: Grid = rotated.map(row => row.slice())
  for (let r = 0; r < SIZE; r++) {
    const { row: nr, scoreDelta: sd, moved: mv } = slideAndMergeRowLeft(rotated[r])
    newGrid[r] = nr
    if (mv) moved = true
    scoreDelta += sd
  }
  const unrotated = rotateGrid(newGrid, (4 - times) % 4)
  return { grid: unrotated, moved, scoreDelta }
}

export function canMoveAny(grid: Grid): boolean {
  // any empty cell
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      if (grid[r][c] === 0) return true
      if (c < SIZE - 1 && grid[r][c] === grid[r][c + 1]) return true
      if (r < SIZE - 1 && grid[r][c] === grid[r + 1][c]) return true
    }
  }
  return false
}

export function hasWon(grid: Grid): boolean {
  for (let r = 0; r < SIZE; r++) for (let c = 0; c < SIZE; c++) if (grid[r][c] >= 2048) return true
  return false
}
