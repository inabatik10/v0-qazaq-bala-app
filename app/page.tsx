'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Mascot } from '@/components/mascot'
import { ProgressStars } from '@/components/progress-stars'
import { playClick, playPop } from '@/lib/sounds'

function CloudDecoration({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 120 50" className={className} aria-hidden="true">
      <ellipse cx="60" cy="30" rx="50" ry="18" fill="white" opacity="0.7" />
      <ellipse cx="35" cy="25" rx="30" ry="16" fill="white" opacity="0.8" />
      <ellipse cx="85" cy="25" rx="30" ry="16" fill="white" opacity="0.8" />
      <ellipse cx="60" cy="22" rx="35" ry="18" fill="white" opacity="0.9" />
    </svg>
  )
}

function KazakhPattern() {
  return (
    <svg viewBox="0 0 400 60" className="w-full h-auto opacity-10" aria-hidden="true">
      <g fill="#1E3A5F">
        {[0, 80, 160, 240, 320].map((x) => (
          <g key={x} transform={`translate(${x}, 0)`}>
            <path d="M20 30 L30 10 L40 30 L30 50 Z" />
            <path d="M10 30 L20 20 L30 30 L20 40 Z" opacity="0.5" />
            <path d="M40 30 L50 20 L60 30 L50 40 Z" opacity="0.5" />
          </g>
        ))}
      </g>
    </svg>
  )
}

interface NavButtonProps {
  href: string
  color: string
  icon: React.ReactNode
  label: string
  delay: number
}

function NavButton({ href, color, icon, label, delay }: NavButtonProps) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  return (
    <Link
      href={href}
      onClick={() => playPop()}
      className={`
        flex flex-col items-center justify-center gap-2
        w-28 h-28 rounded-3xl shadow-lg
        transition-all duration-300 ease-out
        hover:scale-110 active:scale-95
        ${visible ? 'animate-bounce-in' : 'opacity-0 scale-0'}
      `}
      style={{
        backgroundColor: color,
        boxShadow: `0 6px 0 rgba(0,0,0,0.15), 0 10px 25px rgba(0,0,0,0.12)`,
      }}
      aria-label={label}
    >
      <div className="w-12 h-12 text-white">{icon}</div>
      <span className="text-xs font-bold text-white/90">{label}</span>
    </Link>
  )
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <main className="relative min-h-dvh flex flex-col overflow-hidden" style={{
      background: 'linear-gradient(180deg, #87CEEB 0%, #B0E0E6 30%, #E0F7FA 60%, #FFF8F0 100%)',
    }}>
      {/* Floating clouds */}
      <CloudDecoration className="absolute top-4 left-2 w-28 animate-cloud-drift" />
      <CloudDecoration className="absolute top-12 right-0 w-36 animate-cloud-drift" style={{ animationDelay: '2s' } as React.CSSProperties} />
      <CloudDecoration className="absolute top-24 left-1/4 w-20 animate-cloud-drift" style={{ animationDelay: '4s' } as React.CSSProperties} />

      {/* Top bar */}
      <header className="relative z-10 flex items-center justify-between px-4 pt-4">
        <ProgressStars />
        <Link
          href="/parent"
          onClick={() => playClick()}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-white/60 shadow-md hover:bg-white/80 transition-colors"
          aria-label="Parent Dashboard"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#1E3A5F" strokeWidth="2" strokeLinecap="round">
            <rect x="3" y="8" width="12" height="9" rx="2" />
            <path d="M6 8V5a3 3 0 016 0v3" />
          </svg>
        </Link>
      </header>

      {/* Title + Mascot section */}
      <section className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 pb-4">
        {/* Title */}
        <div className={`text-center mb-2 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'}`}>
          <h1 className="text-4xl md:text-5xl font-extrabold text-deep-blue tracking-tight text-balance">
            Qazaq Bala
          </h1>
          <p className="text-sm md:text-base text-deep-blue/60 font-medium mt-1">
            {'Ойна, \u04AFйрен, \u04E9с!'}
          </p>
        </div>

        {/* Mascot */}
        <div className={`my-4 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
          <Mascot mood="waving" size={160} />
        </div>

        {/* Game navigation buttons */}
        <nav className="flex flex-wrap items-center justify-center gap-5 mt-2">
          <NavButton
            href="/syllable-constructor"
            color="#2DD4BF"
            delay={400}
            label="Syllables"
            icon={
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="16" height="16" rx="3" />
                <rect x="28" y="4" width="16" height="16" rx="3" />
                <rect x="16" y="28" width="16" height="16" rx="3" />
              </svg>
            }
          />
          <NavButton
            href="/sound-lotto"
            color="#FB7185"
            delay={550}
            label="Sound Lotto"
            icon={
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <circle cx="24" cy="24" r="8" />
                <path d="M36 18 C40 14 44 20 40 26" />
                <path d="M40 12 C46 8 52 18 46 28" />
                <path d="M12 18 C8 14 4 20 8 26" />
                <path d="M8 12 C2 8 -4 18 2 28" />
              </svg>
            }
          />
          <NavButton
            href="/interactive-story"
            color="#F59E0B"
            delay={700}
            label="Story"
            icon={
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 8 L24 4 L44 8 V40 L24 44 L4 40 Z" />
                <line x1="24" y1="4" x2="24" y2="44" />
              </svg>
            }
          />
          <NavButton
            href="/roadmap"
            color="#86EFAC"
            delay={850}
            label="Roadmap"
            icon={
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 40 Q16 30 24 32 Q32 34 40 20 L40 8" />
                <circle cx="12" cy="36" r="3" fill="currentColor" />
                <circle cx="28" cy="30" r="3" fill="currentColor" />
                <polygon points="40,4 43,10 37,10" fill="currentColor" />
              </svg>
            }
          />
        </nav>
      </section>

      {/* Bottom Kazakh pattern */}
      <div className="relative z-10 pb-2">
        <KazakhPattern />
      </div>

      {/* Ground gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24" style={{
        background: 'linear-gradient(180deg, transparent 0%, #D4E7D4 50%, #B8D4B8 100%)',
      }} aria-hidden="true" />
    </main>
  )
}
