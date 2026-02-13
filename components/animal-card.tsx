'use client'

import { useState } from 'react'

interface AnimalCardProps {
  animal: string
  kazakh: string
  onomatopoeia: string
  color: string
  selected?: boolean
  correct?: boolean | null
  onClick: () => void
}

function AnimalIllustration({ animal, size = 60 }: { animal: string; size?: number }) {
  switch (animal) {
    case 'cow':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
          <ellipse cx="40" cy="50" rx="25" ry="18" fill="#F5F5DC" />
          <ellipse cx="40" cy="48" rx="20" ry="14" fill="#8B4513" opacity="0.3" />
          <circle cx="40" cy="32" r="16" fill="#F5F5DC" />
          <ellipse cx="40" cy="40" rx="10" ry="7" fill="#FFD1DC" />
          <circle cx="37" cy="38" r="1.5" fill="#333" />
          <circle cx="43" cy="38" r="1.5" fill="#333" />
          <circle cx="34" cy="30" r="3" fill="#333" />
          <circle cx="35" cy="29" r="1" fill="white" />
          <circle cx="46" cy="30" r="3" fill="#333" />
          <circle cx="47" cy="29" r="1" fill="white" />
          <path d="M22 28 Q18 20 24 24" fill="#F5F5DC" stroke="#DDD" strokeWidth="1" />
          <path d="M58 28 Q62 20 56 24" fill="#F5F5DC" stroke="#DDD" strokeWidth="1" />
          <rect x="28" y="64" width="6" height="10" rx="3" fill="#F5F5DC" />
          <rect x="46" y="64" width="6" height="10" rx="3" fill="#F5F5DC" />
        </svg>
      )
    case 'sheep':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
          <g>
            <circle cx="30" cy="48" r="8" fill="white" />
            <circle cx="50" cy="48" r="8" fill="white" />
            <circle cx="40" cy="42" r="10" fill="white" />
            <circle cx="25" cy="42" r="7" fill="white" />
            <circle cx="55" cy="42" r="7" fill="white" />
            <circle cx="40" cy="52" r="9" fill="white" />
          </g>
          <circle cx="40" cy="30" r="12" fill="#2D2D2D" />
          <circle cx="36" cy="28" r="2.5" fill="white" />
          <circle cx="36.5" cy="28" r="1.5" fill="#333" />
          <circle cx="44" cy="28" r="2.5" fill="white" />
          <circle cx="44.5" cy="28" r="1.5" fill="#333" />
          <ellipse cx="40" cy="34" rx="4" ry="2.5" fill="#FFB6C1" />
          <rect x="30" y="58" width="5" height="12" rx="2.5" fill="#2D2D2D" />
          <rect x="45" y="58" width="5" height="12" rx="2.5" fill="#2D2D2D" />
        </svg>
      )
    case 'horse':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
          <ellipse cx="42" cy="48" rx="22" ry="16" fill="#8B6914" />
          <path d="M28 40 Q22 22 30 18" stroke="#8B6914" strokeWidth="10" strokeLinecap="round" fill="none" />
          <ellipse cx="26" cy="16" rx="10" ry="8" fill="#8B6914" />
          <ellipse cx="20" cy="20" rx="5" ry="3.5" fill="#D4A574" />
          <circle cx="22" cy="14" r="2.5" fill="white" />
          <circle cx="22.5" cy="14" r="1.5" fill="#333" />
          <path d="M28 6 Q26 10 30 12" fill="#3D2B1F" />
          <path d="M24 7 Q22 11 26 12" fill="#3D2B1F" />
          <path d="M60 50 Q68 46 66 52 Q72 50 68 56" stroke="#3D2B1F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <rect x="28" y="60" width="6" height="14" rx="3" fill="#8B6914" />
          <rect x="38" y="62" width="6" height="12" rx="3" fill="#8B6914" />
          <rect x="48" y="62" width="6" height="12" rx="3" fill="#8B6914" />
          <rect x="56" y="60" width="6" height="14" rx="3" fill="#8B6914" />
        </svg>
      )
    case 'bird':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
          <ellipse cx="40" cy="42" rx="16" ry="14" fill="#2DD4BF" />
          <circle cx="40" cy="26" r="11" fill="#2DD4BF" />
          <circle cx="37" cy="24" r="2.5" fill="white" />
          <circle cx="37.5" cy="24" r="1.5" fill="#333" />
          <circle cx="43" cy="24" r="2.5" fill="white" />
          <circle cx="43.5" cy="24" r="1.5" fill="#333" />
          <polygon points="40,28 36,32 44,32" fill="#F59E0B" />
          <path d="M26 38 Q14 30 22 44" fill="#1E9E8F" />
          <path d="M54 38 Q66 30 58 44" fill="#1E9E8F" />
          <rect x="34" y="54" width="4" height="8" rx="2" fill="#F59E0B" />
          <rect x="42" y="54" width="4" height="8" rx="2" fill="#F59E0B" />
          <circle cx="35" cy="22" r="4" fill="#FB7185" opacity="0.3" />
          <circle cx="46" cy="22" r="4" fill="#FB7185" opacity="0.3" />
        </svg>
      )
    case 'dombra':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
          <rect x="37" y="8" width="6" height="50" rx="3" fill="#8B6914" />
          <ellipse cx="40" cy="60" rx="18" ry="14" fill="#D4A574" />
          <ellipse cx="40" cy="58" rx="12" ry="9" fill="#E8C49A" />
          <circle cx="40" cy="58" r="3" fill="#3D2B1F" />
          <line x1="39" y1="12" x2="39" y2="55" stroke="#333" strokeWidth="0.5" />
          <line x1="41" y1="12" x2="41" y2="55" stroke="#333" strokeWidth="0.5" />
          <rect x="35" y="8" width="10" height="6" rx="2" fill="#3D2B1F" />
          <circle cx="36" cy="11" r="1.5" fill="#F59E0B" />
          <circle cx="44" cy="11" r="1.5" fill="#F59E0B" />
          <path d="M24 50 Q20 46 28 48" stroke="#F59E0B" strokeWidth="1" fill="none" opacity="0.5" />
          <path d="M56 50 Q60 46 52 48" stroke="#F59E0B" strokeWidth="1" fill="none" opacity="0.5" />
          <path d="M22 54 Q18 50 26 52" stroke="#2DD4BF" strokeWidth="1" fill="none" opacity="0.4" />
          <path d="M58 54 Q62 50 54 52" stroke="#2DD4BF" strokeWidth="1" fill="none" opacity="0.4" />
        </svg>
      )
    default:
      return (
        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-2xl font-bold text-muted-foreground">
          ?
        </div>
      )
  }
}

export function AnimalCard({
  animal,
  kazakh,
  onomatopoeia,
  color,
  selected = false,
  correct = null,
  onClick,
}: AnimalCardProps) {
  const [tapped, setTapped] = useState(false)

  function handleClick() {
    setTapped(true)
    setTimeout(() => setTapped(false), 300)
    onClick()
  }

  const borderColor =
    correct === true ? '#86EFAC' :
    correct === false ? '#FB7185' :
    selected ? '#F59E0B' : 'transparent'

  const shakeClass = correct === false ? 'animate-gentle-shake' : ''

  return (
    <button
      onClick={handleClick}
      className={`
        relative flex flex-col items-center justify-center
        rounded-3xl p-4 gap-2
        transition-all duration-200
        game-tile select-none
        ${tapped ? 'scale-95' : 'hover:scale-105 active:scale-95'}
        ${shakeClass}
      `}
      style={{
        backgroundColor: `${color}20`,
        border: `4px solid ${borderColor}`,
        boxShadow: selected ? `0 0 20px ${color}40` : '0 4px 12px rgba(0,0,0,0.08)',
      }}
      aria-label={`${kazakh} - ${onomatopoeia}`}
    >
      <AnimalIllustration animal={animal.replace(/\d/g, '')} size={64} />
      <span className="text-sm font-bold text-deep-blue">{kazakh}</span>
      <span className="text-xs text-muted-foreground">{onomatopoeia}</span>
      {correct === true && (
        <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-soft-green/20">
          <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
            <circle cx="20" cy="20" r="18" fill="#86EFAC" />
            <path d="M12 20L18 26L28 14" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </button>
  )
}

export { AnimalIllustration }
