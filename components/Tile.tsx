'use client'
import { motion } from 'framer-motion'

function tileColors(value: number) {
  const map: Record<number, { bg: string; text: string }> = {
    0: { bg: '#2C2C2C', text: '#776E65' },
    2: { bg: '#EEE4DA', text: '#776E65' },
    4: { bg: '#EDE0C8', text: '#776E65' },
    8: { bg: '#F2B179', text: '#F9F6F2' },
    16: { bg: '#F59563', text: '#F9F6F2' },
    32: { bg: '#F67C5F', text: '#F9F6F2' },
    64: { bg: '#F65E3B', text: '#F9F6F2' },
    128: { bg: '#EDCF72', text: '#776E65' },
    256: { bg: '#EDCC61', text: '#776E65' },
    512: { bg: '#EDC850', text: '#776E65' },
    1024: { bg: '#EDC53F', text: '#776E65' },
    2048: { bg: '#EDC22E', text: '#776E65' },
  }
  const found = map[value] ?? { bg: '#3C3C3C', text: '#F9F6F2' }
  return found
}

export function Tile({ value, idx }: { value: number; idx: string }) {
  const { bg, text } = tileColors(value)
  const isEmpty = value === 0
  const display = value === 0 ? '' : String(value)
  const sizeClasses = value >= 1024 ? 'text-xl md:text-2xl' : value >= 128 ? 'text-2xl md:text-3xl' : 'text-3xl md:text-4xl'
  return (
    <motion.div
      layoutId={idx}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30, mass: 0.4 }}
      className="tile-shadow rounded-lg w-full h-full flex items-center justify-center font-bold"
      style={{ background: bg, color: text }}
    >
      <span className={`select-none ${sizeClasses}`}>{display}</span>
    </motion.div>
  )
}
