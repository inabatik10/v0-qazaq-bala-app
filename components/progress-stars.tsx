'use client'

import { useEffect, useState } from 'react'
import { getProgress } from '@/lib/progress'

interface ProgressStarsProps {
  className?: string
}

export function ProgressStars({ className = '' }: ProgressStarsProps) {
  const [stars, setStars] = useState(0)

  useEffect(() => {
    setStars(getProgress().starsEarned)
  }, [])

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="#F59E0B" aria-hidden="true">
        <polygon points="12,2 14.5,9 22,9 16,13.5 18,21 12,16.5 6,21 8,13.5 2,9 9.5,9" />
      </svg>
      <span className="text-lg font-bold text-deep-blue">{stars}</span>
    </div>
  )
}
