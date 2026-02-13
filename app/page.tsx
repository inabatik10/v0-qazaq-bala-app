'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Mascot } from '@/components/mascot'
import { ProgressStars } from '@/components/progress-stars'
import { playClick, playPop } from '@/lib/sounds'

function CloudDecoration({ className, style }: { className: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 120 50" className={className} style={style} aria-hidden="true">
      <ellipse cx="60" cy="30" rx="50" ry="18" fill="white" opacity="0.7" />
      <ellipse cx="35" cy="25" rx="30" ry="16" fill="white" opacity="0.8" />
      <ellipse cx="85" cy="25" rx="30" ry="16" fill="white" opacity="0.8" />
      <ellipse cx="60" cy="22" rx="35" ry="18" fill="white" opacity="0.9" />
    </svg>
  )
}

function QoshqarMuizPattern() {
  return (
    <svg viewBox="0 0 400 50" className="w-full h-auto" aria-hidden="true">
      <defs>
        <linearGradient id="ornGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.15" />
          <stop offset="50%" stopColor="#2DD4BF" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <g fill="url(#ornGrad)">
        {[0, 80, 160, 240, 320].map((x) => (
          <g key={x} transform={`translate(${x}, 0)`}>
            {/* Ram horn spiral motif */}
            <path d="M20 25 Q10 8 25 8 Q38 8 30 25 Q22 42 35 42 Q48 42 40 25" fill="none" stroke="url(#ornGrad)" strokeWidth="3" />
            <path d="M50 25 Q60 8 45 8 Q32 8 40 25 Q48 42 35 42 Q22 42 30 25" fill="none" stroke="url(#ornGrad)" strokeWidth="3" />
          </g>
        ))}
      </g>
    </svg>
  )
}

interface NavButtonProps {
  href: string
  color: string
  shadowColor: string
  icon: React.ReactNode
  label: string
  kazakh: string
  delay: number
}

function NavButton({ href, color, shadowColor, icon, label, kazakh, delay }: NavButtonProps) {
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(t)
  }, [delay])

  return (
    <Link
      href={href}
      onClick={() => playPop()}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      className={`
        flex flex-col items-center justify-center gap-1.5
        w-[7.5rem] h-[7.5rem] rounded-3xl
        transition-all duration-200 ease-out
        ${visible ? 'animate-bounce-in' : 'opacity-0 scale-0'}
      `}
      style={{
        backgroundColor: color,
        boxShadow: pressed
          ? `0 2px 0 ${shadowColor}, 0 3px 10px rgba(0,0,0,0.1)`
          : `0 6px 0 ${shadowColor}, 0 10px 25px rgba(0,0,0,0.12)`,
        transform: pressed ? 'translateY(4px) scale(0.97)' : undefined,
      }}
      aria-label={label}
    >
      <div className="w-10 h-10 text-white">{icon}</div>
      <span className="text-[11px] font-bold text-white/90 leading-tight text-center">{kazakh}</span>
      <span className="text-[9px] font-medium text-white/60">{label}</span>
    </Link>
  )
}

/* Bottom navigation bar with Yurt (Home), Book (Stories), Star (Achievements) */
function BottomNav() {
  return (
    <nav className="relative z-20 flex items-center justify-around px-4 py-3 bg-white/90 shadow-[0_-2px_10px_rgba(0,0,0,0.06)] rounded-t-3xl" aria-label="Main navigation">
      {/* Yurt - Home */}
      <Link
        href="/"
        onClick={() => playClick()}
        className="flex flex-col items-center gap-0.5 text-turquoise"
        aria-label="Home"
        aria-current="page"
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
          <path d="M4 22 L14 6 L24 22 Z" />
          <rect x="12" y="16" width="4" height="6" rx="0.5" fill="#F59E0B" />
        </svg>
        <span className="text-[10px] font-bold">{'\u04AE\u0439'}</span>
      </Link>
      {/* Book - Stories */}
      <Link
        href="/interactive-story"
        onClick={() => playClick()}
        className="flex flex-col items-center gap-0.5 text-deep-blue/40 hover:text-coral transition-colors"
        aria-label="Stories"
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 6 L14 4 L24 6 V22 L14 24 L4 22 Z" />
          <line x1="14" y1="4" x2="14" y2="24" />
          {/* small ornament */}
          <circle cx="9" cy="12" r="1" fill="currentColor" opacity="0.3" />
          <circle cx="19" cy="12" r="1" fill="currentColor" opacity="0.3" />
        </svg>
        <span className="text-[10px] font-bold">{'\u0415\u0440\u0442\u0435\u0433\u0456'}</span>
      </Link>
      {/* Star - Achievements */}
      <Link
        href="/roadmap"
        onClick={() => playClick()}
        className="flex flex-col items-center gap-0.5 text-deep-blue/40 hover:text-gold transition-colors"
        aria-label="Achievements"
      >
        <svg width="28" height="28" viewBox="0 0 28 28" fill="currentColor" aria-hidden="true">
          <polygon points="14,2 17,10 26,10 19,15 21,24 14,19 7,24 9,15 2,10 11,10" />
        </svg>
        <span className="text-[10px] font-bold">{'\u0416\u04B1\u043B\u0434\u044B\u0437'}</span>
      </Link>
    </nav>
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
      <CloudDecoration className="absolute top-12 right-0 w-36 animate-cloud-drift" style={{ animationDelay: '2s' }} />
      <CloudDecoration className="absolute top-24 left-1/4 w-20 animate-cloud-drift" style={{ animationDelay: '4s' }} />

      {/* Top bar */}
      <header className="relative z-10 flex items-center justify-between px-4 pt-4">
        <ProgressStars />
        <Link
          href="/parent"
          onClick={() => playClick()}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-white/60 shadow-md hover:bg-white/80 transition-colors"
          aria-label="Parent Dashboard"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="#1E3A5F" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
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
            {'\u041E\u0439\u043D\u0430, \u04AF\u0439\u0440\u0435\u043D, \u04E9\u0441!'}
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
            shadowColor="#14B8A6"
            delay={400}
            label="Syllables"
            kazakh={'\u0411\u0443\u044B\u043D\u0434\u0430\u0440'}
            icon={
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <rect x="4" y="4" width="16" height="16" rx="4" />
                <rect x="28" y="4" width="16" height="16" rx="4" />
                <rect x="16" y="28" width="16" height="16" rx="4" />
              </svg>
            }
          />
          <NavButton
            href="/sound-lotto"
            color="#FB7185"
            shadowColor="#E11D48"
            delay={550}
            label="Sound Lotto"
            kazakh={'\u0414\u044B\u0431\u044B\u0441 \u043B\u043E\u0442\u043E'}
            icon={
              <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                <circle cx="24" cy="24" r="8" />
                <path d="M36 18 C40 14 44 20 40 26" />
                <path d="M12 18 C8 14 4 20 8 26" />
              </svg>
            }
          />
          <NavButton
            href="/interactive-story"
            color="#F59E0B"
            shadowColor="#D97706"
            delay={700}
            label="Story"
            kazakh={'\u0415\u0440\u0442\u0435\u0433\u0456'}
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
            shadowColor="#22C55E"
            delay={850}
            label="Roadmap"
            kazakh={'\u0416\u043E\u043B'}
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

        {/* Play button */}
        <div className={`mt-6 transition-all duration-500 delay-1000 ${mounted ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`}>
          <Link
            href="/syllable-constructor"
            onClick={() => playPop()}
            className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl text-xl font-extrabold text-white transition-all hover:scale-105 active:scale-95 active:translate-y-1"
            style={{
              background: 'linear-gradient(135deg, #2DD4BF, #14B8A6)',
              boxShadow: '0 6px 0 #0D9488, 0 10px 25px rgba(0,0,0,0.15)',
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              <polygon points="6,3 20,12 6,21" />
            </svg>
            {'\u041E\u0439\u043D\u0430\u0443'}
          </Link>
        </div>
      </section>

      {/* Bottom Kazakh ornament pattern */}
      <div className="relative z-10 pb-0">
        <QoshqarMuizPattern />
      </div>

      {/* Ground gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-24 z-0" style={{
        background: 'linear-gradient(180deg, transparent 0%, #D4E7D4 50%, #B8D4B8 100%)',
      }} aria-hidden="true" />

      {/* Bottom nav bar */}
      <BottomNav />
    </main>
  )
}
