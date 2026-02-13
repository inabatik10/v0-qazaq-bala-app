'use client'

import { useEffect, useState } from 'react'

export type MascotMood = 'idle' | 'happy' | 'thinking' | 'celebrating' | 'sleeping' | 'waving'

interface MascotProps {
  mood?: MascotMood
  size?: number
  className?: string
}

export function Mascot({ mood = 'idle', size = 120, className = '' }: MascotProps) {
  const [blink, setBlink] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setBlink(true)
      setTimeout(() => setBlink(false), 150)
    }, 3000 + Math.random() * 2000)
    return () => clearInterval(interval)
  }, [])

  const animClass =
    mood === 'happy' ? 'animate-bounce' :
    mood === 'celebrating' ? 'animate-bounce' :
    mood === 'thinking' ? 'animate-pulse' :
    mood === 'waving' ? 'animate-wiggle' :
    mood === 'sleeping' ? '' :
    'animate-float'

  return (
    <div
      className={`inline-block ${animClass} ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label="Bota the baby camel mascot"
    >
      <svg
        viewBox="0 0 200 200"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Body */}
        <ellipse cx="100" cy="140" rx="55" ry="40" fill="#D4A574" />
        {/* Body highlight */}
        <ellipse cx="95" cy="135" rx="40" ry="28" fill="#E8C49A" opacity="0.6" />

        {/* Legs */}
        <rect x="60" y="165" width="14" height="28" rx="7" fill="#C49A6C" />
        <rect x="80" y="168" width="14" height="25" rx="7" fill="#C49A6C" />
        <rect x="108" y="168" width="14" height="25" rx="7" fill="#C49A6C" />
        <rect x="128" y="165" width="14" height="28" rx="7" fill="#C49A6C" />
        {/* Hooves */}
        <ellipse cx="67" cy="194" rx="8" ry="4" fill="#8B6914" />
        <ellipse cx="87" cy="194" rx="8" ry="4" fill="#8B6914" />
        <ellipse cx="115" cy="194" rx="8" ry="4" fill="#8B6914" />
        <ellipse cx="135" cy="194" rx="8" ry="4" fill="#8B6914" />

        {/* Hump */}
        <ellipse cx="100" cy="108" rx="25" ry="18" fill="#D4A574" />
        <ellipse cx="98" cy="105" rx="18" ry="12" fill="#E8C49A" opacity="0.5" />

        {/* Neck */}
        <path d="M75 125 Q65 90 70 55" stroke="#D4A574" strokeWidth="24" strokeLinecap="round" fill="none" />
        <path d="M75 125 Q65 90 70 55" stroke="#E8C49A" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.4" />

        {/* Head */}
        <ellipse cx="65" cy="48" rx="28" ry="24" fill="#D4A574" />
        {/* Head highlight */}
        <ellipse cx="62" cy="44" rx="18" ry="15" fill="#E8C49A" opacity="0.5" />

        {/* Snout */}
        <ellipse cx="48" cy="55" rx="16" ry="12" fill="#E8C49A" />
        {/* Nostrils */}
        <circle cx="44" cy="56" r="2" fill="#8B6914" />
        <circle cx="52" cy="56" r="2" fill="#8B6914" />

        {/* Mouth */}
        {mood === 'happy' || mood === 'celebrating' ? (
          <path d="M42 62 Q48 68 55 62" stroke="#8B6914" strokeWidth="2" fill="none" strokeLinecap="round" />
        ) : mood === 'sleeping' ? (
          <path d="M42 63 Q48 60 55 63" stroke="#8B6914" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        ) : (
          <path d="M44 63 Q48 66 52 63" stroke="#8B6914" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        )}

        {/* Eyes */}
        {mood === 'sleeping' ? (
          <>
            <path d="M54 42 Q58 39 62 42" stroke="#8B6914" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M68 40 Q72 37 76 40" stroke="#8B6914" strokeWidth="2" fill="none" strokeLinecap="round" />
          </>
        ) : blink ? (
          <>
            <path d="M54 41 L64 41" stroke="#3D2B1F" strokeWidth="2" strokeLinecap="round" />
            <path d="M68 39 L78 39" stroke="#3D2B1F" strokeWidth="2" strokeLinecap="round" />
          </>
        ) : (
          <>
            {/* Left eye */}
            <circle cx="59" cy="40" r="5" fill="white" />
            <circle cx="60" cy="40" r="3.5" fill="#3D2B1F" />
            <circle cx="61.5" cy="38.5" r="1.2" fill="white" />
            {/* Right eye */}
            <circle cx="73" cy="38" r="5" fill="white" />
            <circle cx="74" cy="38" r="3.5" fill="#3D2B1F" />
            <circle cx="75.5" cy="36.5" r="1.2" fill="white" />
          </>
        )}

        {/* Ears */}
        <ellipse cx="50" cy="28" rx="6" ry="10" fill="#D4A574" transform="rotate(-15 50 28)" />
        <ellipse cx="50" cy="28" rx="3" ry="6" fill="#F0B8A0" transform="rotate(-15 50 28)" />
        <ellipse cx="80" cy="26" rx="6" ry="10" fill="#D4A574" transform="rotate(15 80 26)" />
        <ellipse cx="80" cy="26" rx="3" ry="6" fill="#F0B8A0" transform="rotate(15 80 26)" />

        {/* Tuft of hair on top */}
        <path d="M60 22 Q63 12 58 18 Q65 8 65 20 Q70 10 68 22" fill="#C49A6C" />

        {/* Tail */}
        <path d="M153 130 Q170 120 165 135 Q175 128 168 140" stroke="#C49A6C" strokeWidth="4" fill="none" strokeLinecap="round" />
        <circle cx="168" cy="140" r="5" fill="#C49A6C" />

        {/* Blush cheeks */}
        {(mood === 'happy' || mood === 'celebrating') && (
          <>
            <circle cx="45" cy="50" r="5" fill="#FB7185" opacity="0.3" />
            <circle cx="80" cy="46" r="5" fill="#FB7185" opacity="0.3" />
          </>
        )}

        {/* Celebrating stars */}
        {mood === 'celebrating' && (
          <>
            <circle cx="30" cy="20" r="3" fill="#F59E0B" className="animate-sparkle" />
            <circle cx="100" cy="10" r="2.5" fill="#FB7185" className="animate-sparkle" style={{ animationDelay: '0.3s' }} />
            <circle cx="140" cy="25" r="3" fill="#2DD4BF" className="animate-sparkle" style={{ animationDelay: '0.6s' }} />
          </>
        )}

        {/* Sleeping Zzz */}
        {mood === 'sleeping' && (
          <g className="animate-float">
            <text x="90" y="30" fontSize="14" fill="#1E3A5F" fontWeight="bold" opacity="0.5">z</text>
            <text x="100" y="20" fontSize="11" fill="#1E3A5F" fontWeight="bold" opacity="0.35">z</text>
            <text x="108" y="12" fontSize="8" fill="#1E3A5F" fontWeight="bold" opacity="0.2">z</text>
          </g>
        )}
      </svg>
    </div>
  )
}
