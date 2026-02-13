'use client'

import { useState } from 'react'
import { playClick } from '@/lib/sounds'

interface GameButtonProps {
  onClick: () => void
  color: string
  icon: React.ReactNode
  label?: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
}

export function GameButton({
  onClick,
  color,
  icon,
  label,
  size = 'lg',
  className = '',
  disabled = false,
}: GameButtonProps) {
  const [pressed, setPressed] = useState(false)

  const sizeClasses = {
    sm: 'w-14 h-14',
    md: 'w-20 h-20',
    lg: 'w-28 h-28',
  }

  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  }

  function handleClick() {
    if (disabled) return
    playClick()
    setPressed(true)
    setTimeout(() => setPressed(false), 200)
    onClick()
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled}
      className={`
        flex flex-col items-center justify-center gap-1
        rounded-3xl shadow-lg
        transition-all duration-150 ease-out
        active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-ring
        ${pressed ? 'scale-95' : 'hover:scale-105'}
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${sizeClasses[size]}
        ${className}
      `}
      style={{
        backgroundColor: color,
        boxShadow: `0 6px 0 ${adjustColor(color, -30)}, 0 8px 20px rgba(0,0,0,0.15)`,
        transform: pressed ? 'translateY(3px)' : undefined,
      }}
      aria-label={label}
    >
      <div className={`${iconSizes[size]} text-white`}>{icon}</div>
      {label && size === 'lg' && (
        <span className="text-xs font-bold text-white/90 mt-0.5">{label}</span>
      )}
    </button>
  )
}

function adjustColor(hex: string, amount: number): string {
  const num = parseInt(hex.replace('#', ''), 16)
  const r = Math.max(0, Math.min(255, (num >> 16) + amount))
  const g = Math.max(0, Math.min(255, ((num >> 8) & 0xff) + amount))
  const b = Math.max(0, Math.min(255, (num & 0xff) + amount))
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`
}
