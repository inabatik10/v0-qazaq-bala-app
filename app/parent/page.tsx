'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { getProgress, updateProgress, checkPin, type UserProgress } from '@/lib/progress'
import { KAZAKH_ALPHABET } from '@/lib/game-data'
import { playClick, playSuccess, playError } from '@/lib/sounds'

function PinGate({ onUnlock }: { onUnlock: () => void }) {
  const [pin, setPin] = useState('')
  const [error, setError] = useState(false)

  const handleDigit = (d: string) => {
    playClick()
    if (pin.length >= 4) return
    const newPin = pin + d
    setPin(newPin)
    if (newPin.length === 4) {
      if (checkPin(newPin)) {
        playSuccess()
        onUnlock()
      } else {
        playError()
        setError(true)
        setTimeout(() => {
          setPin('')
          setError(false)
        }, 800)
      }
    }
  }

  const handleDelete = () => {
    playClick()
    setPin((p) => p.slice(0, -1))
  }

  return (
    <div className="min-h-dvh flex flex-col items-center justify-center gap-8 px-6" style={{
      background: 'linear-gradient(180deg, #1E3A5F 0%, #2C5282 100%)',
    }}>
      <Link
        href="/"
        className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
        aria-label="Go back"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
          <path d="M13 4L7 10L13 16" />
        </svg>
      </Link>

      <div className="text-center">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" className="mx-auto mb-4">
          <rect x="10" y="20" width="28" height="22" rx="4" />
          <path d="M16 20V14a8 8 0 0116 0v6" />
          <circle cx="24" cy="32" r="3" fill="white" />
        </svg>
        <h1 className="text-2xl font-bold text-white">Parent Dashboard</h1>
        <p className="text-sm text-white/60 mt-1">Enter PIN to continue</p>
        <p className="text-xs text-white/40 mt-0.5">Default: 1234</p>
      </div>

      {/* PIN dots */}
      <div className="flex gap-4">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`
              w-4 h-4 rounded-full transition-all duration-200
              ${i < pin.length
                ? error ? 'bg-coral scale-110' : 'bg-turquoise scale-110'
                : 'bg-white/20'
              }
              ${error && i < pin.length ? 'animate-gentle-shake' : ''}
            `}
          />
        ))}
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-3 gap-3">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((key) => {
          if (key === '') return <div key="empty" />
          if (key === 'del') {
            return (
              <button
                key="del"
                onClick={handleDelete}
                className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20 active:scale-95 transition-all"
                aria-label="Delete"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
            )
          }
          return (
            <button
              key={key}
              onClick={() => handleDigit(key)}
              className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-2xl font-bold text-white hover:bg-white/20 active:scale-95 transition-all"
            >
              {key}
            </button>
          )
        })}
      </div>
    </div>
  )
}

function StatCard({ label, value, color, icon }: { label: string; value: string | number; color: string; icon: React.ReactNode }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
      <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}20` }}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-extrabold text-deep-blue">{value}</p>
        <p className="text-xs text-deep-blue/50">{label}</p>
      </div>
    </div>
  )
}

function AlphabetGrid({ wordsLearned }: { wordsLearned: string[] }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <h3 className="text-sm font-bold text-deep-blue mb-3">Kazakh Alphabet Progress</h3>
      <div className="grid grid-cols-8 gap-1.5">
        {KAZAKH_ALPHABET.map((letter) => {
          const learned = wordsLearned.some((w) => w.includes(letter.letter))
          return (
            <div
              key={letter.letter}
              className={`
                w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold
                transition-all duration-200
                ${learned
                  ? 'bg-turquoise text-white shadow-sm'
                  : letter.isUnique
                    ? 'bg-lavender/50 text-deep-blue/40 border border-lavender'
                    : 'bg-muted text-deep-blue/30'
                }
              `}
              title={`${letter.letter} (${letter.phonetic})${letter.isUnique ? ' - Unique to Kazakh' : ''}`}
            >
              {letter.letter}
            </div>
          )
        })}
      </div>
      <div className="flex items-center gap-4 mt-3 text-[10px] text-deep-blue/40">
        <span className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-turquoise" /> Learned
        </span>
        <span className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-lavender/50 border border-lavender" /> Unique Kazakh
        </span>
        <span className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-muted" /> Not yet
        </span>
      </div>
    </div>
  )
}

function PlayTimeChart({ dailyLog }: { dailyLog: Record<string, number> }) {
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (6 - i))
    const key = d.toISOString().slice(0, 10)
    return { day: d.toLocaleDateString('en', { weekday: 'short' }), minutes: dailyLog[key] || 0 }
  })

  const maxMin = Math.max(...last7Days.map((d) => d.minutes), 1)

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm">
      <h3 className="text-sm font-bold text-deep-blue mb-3">Play Time (Last 7 Days)</h3>
      <div className="flex items-end justify-between gap-1 h-24">
        {last7Days.map((day) => (
          <div key={day.day} className="flex flex-col items-center gap-1 flex-1">
            <div
              className="w-full rounded-t-md transition-all duration-500"
              style={{
                height: `${Math.max((day.minutes / maxMin) * 100, 4)}%`,
                backgroundColor: day.minutes > 0 ? '#2DD4BF' : '#E2E8F0',
              }}
            />
            <span className="text-[9px] text-deep-blue/40">{day.day}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Dashboard() {
  const [progress, setProgress] = useState<UserProgress | null>(null)
  const [screenTimeLimit, setScreenTimeLimit] = useState(30)

  useEffect(() => {
    const p = getProgress()
    setProgress(p)
    setScreenTimeLimit(p.screenTimeLimitMin)
  }, [])

  const handleScreenTimeChange = useCallback((value: number) => {
    setScreenTimeLimit(value)
    updateProgress({ screenTimeLimitMin: value })
  }, [])

  if (!progress) return null

  const totalMinutes = Math.round(progress.totalPlayTimeMs / 60000)

  return (
    <div className="min-h-dvh" style={{
      background: 'linear-gradient(180deg, #F8FAFC 0%, #EFF6FF 100%)',
    }}>
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4">
        <Link
          href="/"
          onClick={() => playClick()}
          className="flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md active:scale-95 transition-transform"
          aria-label="Go back"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round">
            <path d="M13 4L7 10L13 16" />
          </svg>
        </Link>
        <h1 className="text-lg font-bold text-deep-blue">Parent Dashboard</h1>
        <div className="w-10" />
      </header>

      <div className="px-4 pb-8 flex flex-col gap-4 max-w-lg mx-auto">
        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            label="Words Learned"
            value={progress.wordsLearned.length}
            color="#2DD4BF"
            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="#2DD4BF"><path d="M4 4h16v16H4z M12 4v16" stroke="#2DD4BF" strokeWidth="2" fill="none" /></svg>}
          />
          <StatCard
            label="Stars Earned"
            value={progress.starsEarned}
            color="#F59E0B"
            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="#F59E0B"><polygon points="12,2 14.5,9 22,9 16,13.5 18,21 12,16.5 6,21 8,13.5 2,9 9.5,9" /></svg>}
          />
          <StatCard
            label="Time Played"
            value={`${totalMinutes}m`}
            color="#FB7185"
            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FB7185" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" strokeLinecap="round" /></svg>}
          />
          <StatCard
            label="Syllables"
            value={progress.syllablesFormed.length}
            color="#86EFAC"
            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#86EFAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="8" rx="1" /><rect x="8" y="13" width="8" height="8" rx="1" /></svg>}
          />
        </div>

        {/* Play time chart */}
        <PlayTimeChart dailyLog={progress.dailyPlayLog} />

        {/* Alphabet grid */}
        <AlphabetGrid wordsLearned={progress.wordsLearned} />

        {/* Screen time limit */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-bold text-deep-blue mb-3">Daily Screen Time Limit</h3>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="10"
              max="60"
              step="5"
              value={screenTimeLimit}
              onChange={(e) => handleScreenTimeChange(Number(e.target.value))}
              className="flex-1 h-2 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(90deg, #2DD4BF ${((screenTimeLimit - 10) / 50) * 100}%, #E2E8F0 ${((screenTimeLimit - 10) / 50) * 100}%)`,
              }}
              aria-label="Screen time limit in minutes"
            />
            <span className="text-lg font-bold text-deep-blue w-12 text-right">
              {screenTimeLimit}m
            </span>
          </div>
        </div>

        {/* Game progress */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-bold text-deep-blue mb-3">Game Progress</h3>
          <div className="flex flex-col gap-3">
            <ProgressRow label="Lotto Rounds Won" value={progress.lottoRoundsWon} max={12} color="#FB7185" />
            <ProgressRow label="Story Pages Read" value={progress.storyPagesRead} max={5} color="#F59E0B" />
            <ProgressRow label="Roadmap Unlocked" value={progress.roadmapUnlocked} max={10} color="#2DD4BF" />
          </div>
        </div>
      </div>
    </div>
  )
}

function ProgressRow({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const percent = Math.min((value / max) * 100, 100)
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-deep-blue/60">{label}</span>
        <span className="text-xs font-bold text-deep-blue">{value}/{max}</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
      </div>
    </div>
  )
}

export default function ParentPage() {
  const [unlocked, setUnlocked] = useState(false)

  if (!unlocked) {
    return <PinGate onUnlock={() => setUnlocked(true)} />
  }

  return <Dashboard />
}
