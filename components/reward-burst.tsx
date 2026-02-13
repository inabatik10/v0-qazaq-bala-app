'use client'

import { useEffect, useState } from 'react'

interface RewardBurstProps {
  show: boolean
  onComplete?: () => void
}

interface Particle {
  id: number
  x: number
  y: number
  color: string
  size: number
  delay: number
  angle: number
  distance: number
}

const COLORS = ['#F59E0B', '#FB7185', '#2DD4BF', '#86EFAC', '#E9D5FF']

export function RewardBurst({ show, onComplete }: RewardBurstProps) {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    if (!show) {
      setParticles([])
      return
    }
    const newParticles: Particle[] = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: 50,
      y: 50,
      color: COLORS[i % COLORS.length],
      size: 6 + Math.random() * 10,
      delay: Math.random() * 0.2,
      angle: (i / 20) * 360 + Math.random() * 20,
      distance: 40 + Math.random() * 40,
    }))
    setParticles(newParticles)

    const timer = setTimeout(() => {
      setParticles([])
      onComplete?.()
    }, 1000)

    return () => clearTimeout(timer)
  }, [show, onComplete])

  if (!show || particles.length === 0) return null

  return (
    <div className="fixed inset-0 pointer-events-none z-50" aria-hidden="true">
      {particles.map((p) => {
        const rad = (p.angle * Math.PI) / 180
        const tx = Math.cos(rad) * p.distance
        const ty = Math.sin(rad) * p.distance
        return (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              animation: `star-burst 0.8s ease-out ${p.delay}s forwards`,
              transform: `translate(${tx}vw, ${ty}vh)`,
            }}
          />
        )
      })}
      {/* Central star */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <svg width="60" height="60" viewBox="0 0 60 60" className="animate-bounce-in">
          <polygon
            points="30,2 36,22 58,22 40,34 46,56 30,42 14,56 20,34 2,22 24,22"
            fill="#F59E0B"
          />
        </svg>
      </div>
    </div>
  )
}
