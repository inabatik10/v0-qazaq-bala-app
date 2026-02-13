'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { getProgress, updateProgress, type UserProgress } from '@/lib/progress'
import { KAZAKH_ALPHABET } from '@/lib/game-data'
import { playClick, playSuccess, playError } from '@/lib/sounds'

/* Math-based parental gate -- child-proof but parent-friendly */
function MathGate({ onUnlock }: { onUnlock: () => void }) {
  const problem = useMemo(() => {
    const a = 12 + Math.floor(Math.random() * 20)
    const b = 5 + Math.floor(Math.random() * 15)
    return { a, b, answer: a + b }
  }, [])

  const [input, setInput] = useState('')
  const [error, setError] = useState(false)

  const handleDigit = (d: string) => {
    playClick()
    if (input.length >= 3) return
    const newInput = input + d
    setInput(newInput)
    if (parseInt(newInput) === problem.answer) {
      playSuccess()
      onUnlock()
    }
  }

  const handleDelete = () => {
    playClick()
    setInput((p) => p.slice(0, -1))
  }

  const handleSubmit = () => {
    if (parseInt(input) === problem.answer) {
      playSuccess()
      onUnlock()
    } else {
      playError()
      setError(true)
      setTimeout(() => {
        setInput('')
        setError(false)
      }, 800)
    }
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
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" className="mx-auto mb-4" aria-hidden="true">
          <rect x="10" y="20" width="28" height="22" rx="4" />
          <path d="M16 20V14a8 8 0 0116 0v6" />
          <circle cx="24" cy="32" r="3" fill="white" />
        </svg>
        <h1 className="text-2xl font-bold text-white">{'\u0410\u0442\u0430-\u0430\u043D\u0430 \u043F\u0430\u043D\u0435\u043B\u0456'}</h1>
        <p className="text-sm text-white/60 mt-1">Solve to enter:</p>
      </div>

      {/* Math problem */}
      <div className="bg-white/10 rounded-3xl px-8 py-6 text-center">
        <p className="text-4xl font-extrabold text-white tracking-wider">
          {problem.a} + {problem.b} = ?
        </p>
      </div>

      {/* Answer display */}
      <div className="flex gap-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`
              w-14 h-16 rounded-2xl flex items-center justify-center text-3xl font-extrabold
              transition-all duration-200
              ${input[i] ? 'bg-turquoise text-white' : 'bg-white/10 text-white/20'}
              ${error && input[i] ? 'bg-coral animate-gentle-shake' : ''}
            `}
          >
            {input[i] || ''}
          </div>
        ))}
      </div>

      {/* Keypad */}
      <div className="grid grid-cols-3 gap-3">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'ok'].map((key) => {
          if (key === 'del') {
            return (
              <button
                key="del"
                onClick={handleDelete}
                className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-white hover:bg-white/20 active:scale-95 active:translate-y-1 transition-all"
                aria-label="Delete"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
            )
          }
          if (key === 'ok') {
            return (
              <button
                key="ok"
                onClick={handleSubmit}
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-white active:scale-95 active:translate-y-1 transition-all"
                style={{ backgroundColor: '#2DD4BF' }}
                aria-label="Submit"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12l5 5L19 7" />
                </svg>
              </button>
            )
          }
          return (
            <button
              key={key}
              onClick={() => handleDigit(key)}
              className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-2xl font-bold text-white hover:bg-white/20 active:scale-95 active:translate-y-1 transition-all"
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
      <h3 className="text-sm font-bold text-deep-blue mb-3">{'\u049A\u0430\u0437\u0430\u049B \u04D8\u043B\u0456\u043F\u0431\u0438\u0456'}</h3>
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
          <div className="w-3 h-3 rounded bg-turquoise" /> {'\u04AE\u0439\u0440\u0435\u043D\u0433\u0435\u043D'}
        </span>
        <span className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-lavender/50 border border-lavender" /> {'\u049A\u0430\u0437\u0430\u049B\u0448\u0430'}
        </span>
        <span className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-muted" /> {'\u04D8\u043B\u0456 \u0435\u043C\u0435\u0441'}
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
      <h3 className="text-sm font-bold text-deep-blue mb-3">{'\u041E\u0439\u044B\u043D \u0443\u0430\u049B\u044B\u0442\u044B (7 \u043A\u04AF\u043D)'}</h3>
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

function ProgressRow({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  const percent = Math.min((value / max) * 100, 100)
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs text-deep-blue/60">{label}</span>
        <span className="text-xs font-bold text-deep-blue">{value}/{max}</span>
      </div>
      <div className="h-2.5 rounded-full bg-muted overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${percent}%`, backgroundColor: color }}
        />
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
        <h1 className="text-lg font-bold text-deep-blue">{'\u0410\u0442\u0430-\u0430\u043D\u0430 \u043F\u0430\u043D\u0435\u043B\u0456'}</h1>
        <div className="w-10" />
      </header>

      <div className="px-4 pb-8 flex flex-col gap-4 max-w-lg mx-auto">
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            label={'\u0421\u04E9\u0437\u0434\u0435\u0440'}
            value={progress.wordsLearned.length}
            color="#2DD4BF"
            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#2DD4BF" strokeWidth="2"><path d="M4 4h16v16H4z" /><path d="M12 4v16" /></svg>}
          />
          <StatCard
            label={'\u0416\u04B1\u043B\u0434\u044B\u0437\u0434\u0430\u0440'}
            value={progress.starsEarned}
            color="#F59E0B"
            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="#F59E0B"><polygon points="12,2 14.5,9 22,9 16,13.5 18,21 12,16.5 6,21 8,13.5 2,9 9.5,9" /></svg>}
          />
          <StatCard
            label={'\u0423\u0430\u049B\u044B\u0442'}
            value={`${totalMinutes}m`}
            color="#FB7185"
            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FB7185" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" strokeLinecap="round" /></svg>}
          />
          <StatCard
            label={'\u0411\u0443\u044B\u043D\u0434\u0430\u0440'}
            value={progress.syllablesFormed.length}
            color="#86EFAC"
            icon={<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#86EFAC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="8" height="8" rx="1" /><rect x="13" y="3" width="8" height="8" rx="1" /><rect x="8" y="13" width="8" height="8" rx="1" /></svg>}
          />
        </div>

        <PlayTimeChart dailyLog={progress.dailyPlayLog} />
        <AlphabetGrid wordsLearned={progress.wordsLearned} />

        {/* Screen time limit */}
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-sm font-bold text-deep-blue mb-3">{'\u041A\u04AF\u043D\u0434\u0435\u043B\u0456\u043A\u0442\u0456 \u0448\u0435\u043A\u0442\u0435\u0443'}</h3>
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
          <h3 className="text-sm font-bold text-deep-blue mb-3">{'\u041E\u0439\u044B\u043D \u0431\u0430\u0440\u044B\u0441\u044B'}</h3>
          <div className="flex flex-col gap-3">
            <ProgressRow label={'\u041B\u043E\u0442\u043E \u0440\u0430\u0443\u043D\u0434\u0442\u0430\u0440\u044B'} value={progress.lottoRoundsWon} max={12} color="#FB7185" />
            <ProgressRow label={'\u0415\u0440\u0442\u0435\u0433\u0456 \u0431\u0435\u0442\u0442\u0435\u0440\u0456'} value={progress.storyPagesRead} max={5} color="#F59E0B" />
            <ProgressRow label={'\u0416\u043E\u043B \u0430\u0448\u044B\u043B\u0493\u0430\u043D'} value={progress.roadmapUnlocked} max={10} color="#2DD4BF" />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ParentPage() {
  const [unlocked, setUnlocked] = useState(false)

  if (!unlocked) {
    return <MathGate onUnlock={() => setUnlocked(true)} />
  }

  return <Dashboard />
}
