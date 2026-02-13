'use client'

import { useState } from 'react'
import { playPop } from '@/lib/sounds'

interface LetterTileProps {
  letter: string
  color?: string
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  draggable?: boolean
  className?: string
  highlighted?: boolean
}

export function LetterTile({
  letter,
  color = '#2DD4BF',
  size = 'md',
  onClick,
  className = '',
  highlighted = false,
}: LetterTileProps) {
  const [tapped, setTapped] = useState(false)

  const sizeMap = {
    sm: { box: 'w-10 h-10', text: 'text-lg' },
    md: { box: 'w-16 h-16', text: 'text-3xl' },
    lg: { box: 'w-20 h-20', text: 'text-4xl' },
  }

  function handleClick() {
    playPop()
    setTapped(true)
    setTimeout(() => setTapped(false), 200)
    onClick?.()
  }

  return (
    <button
      onClick={handleClick}
      className={`
        ${sizeMap[size].box}
        ${sizeMap[size].text}
        flex items-center justify-center
        rounded-2xl font-bold text-white
        shadow-lg transition-all duration-150
        game-tile select-none
        ${tapped ? 'scale-90' : 'hover:scale-105 active:scale-95'}
        ${highlighted ? 'animate-pulse-glow ring-4 ring-gold' : ''}
        ${className}
      `}
      style={{
        backgroundColor: color,
        boxShadow: `0 4px 0 rgba(0,0,0,0.2), 0 6px 16px rgba(0,0,0,0.1)`,
      }}
    >
      {letter}
    </button>
  )
}
