'use client'

import { useCallback, useEffect, useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Mascot } from '@/components/mascot'
import { LetterTile } from '@/components/letter-tile'
import { RewardBurst } from '@/components/reward-burst'
import { playPop, playSuccess, playError, playReward, playClick } from '@/lib/sounds'
import { STORY_PAGES } from '@/lib/game-data'
import { readStoryPage, addWord } from '@/lib/progress'

function StoryIllustration({ character }: { character: string }) {
  switch (character) {
    case 'bota':
      return <Mascot mood="happy" size={120} />
    case 'sun':
      return (
        <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="25" fill="#F59E0B" />
          <circle cx="50" cy="50" r="20" fill="#FBBF24" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1={50 + 30 * Math.cos((angle * Math.PI) / 180)}
              y1={50 + 30 * Math.sin((angle * Math.PI) / 180)}
              x2={50 + 42 * Math.cos((angle * Math.PI) / 180)}
              y2={50 + 42 * Math.sin((angle * Math.PI) / 180)}
              stroke="#F59E0B"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
          <circle cx="42" cy="46" r="2.5" fill="#92400E" />
          <circle cx="58" cy="46" r="2.5" fill="#92400E" />
          <path d="M44 56 Q50 62 56 56" stroke="#92400E" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      )
    case 'horse':
      return (
        <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true">
          <ellipse cx="50" cy="60" rx="28" ry="20" fill="#8B6914" />
          <path d="M30 50 Q22 28 32 22" stroke="#8B6914" strokeWidth="12" strokeLinecap="round" fill="none" />
          <ellipse cx="28" cy="20" rx="12" ry="10" fill="#8B6914" />
          <circle cx="24" cy="18" r="3" fill="white" />
          <circle cx="25" cy="18" r="2" fill="#333" />
          <ellipse cx="22" cy="25" rx="6" ry="4" fill="#D4A574" />
          <path d="M30 8 Q28 14 32 16" fill="#3D2B1F" />
          <path d="M26 9 Q24 14 28 15" fill="#3D2B1F" />
          <rect x="32" y="75" width="8" height="16" rx="4" fill="#8B6914" />
          <rect x="44" y="76" width="8" height="15" rx="4" fill="#8B6914" />
          <rect x="56" y="76" width="8" height="15" rx="4" fill="#8B6914" />
          <rect x="66" y="75" width="8" height="16" rx="4" fill="#8B6914" />
          <path d="M76 55 Q88 50 84 60 Q92 56 86 66" stroke="#3D2B1F" strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
      )
    case 'dombra':
      return (
        <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true">
          <rect x="45" y="10" width="10" height="60" rx="5" fill="#8B6914" />
          <ellipse cx="50" cy="75" rx="22" ry="18" fill="#D4A574" />
          <ellipse cx="50" cy="73" rx="15" ry="12" fill="#E8C49A" />
          <circle cx="50" cy="73" r="4" fill="#3D2B1F" />
          <line x1="48" y1="15" x2="48" y2="68" stroke="#333" strokeWidth="0.8" />
          <line x1="52" y1="15" x2="52" y2="68" stroke="#333" strokeWidth="0.8" />
          <rect x="42" y="10" width="16" height="8" rx="3" fill="#3D2B1F" />
          <circle cx="44" cy="14" r="2" fill="#F59E0B" />
          <circle cx="56" cy="14" r="2" fill="#F59E0B" />
          {[30, 60, 90].map((x) => (
            <path key={x} d={`M${x - 18} 65 Q${x - 22} 60 ${x - 10} 62`} stroke="#F59E0B" strokeWidth="1.5" fill="none" opacity="0.4" />
          ))}
        </svg>
      )
    case 'stars':
      return (
        <svg width="120" height="120" viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r="48" fill="#1E3A5F" />
          {[
            { x: 30, y: 25, s: 8 },
            { x: 70, y: 20, s: 10 },
            { x: 50, y: 40, s: 12 },
            { x: 20, y: 55, s: 6 },
            { x: 80, y: 50, s: 7 },
            { x: 40, y: 70, s: 9 },
            { x: 65, y: 65, s: 8 },
          ].map((star, i) => (
            <g key={i} className="animate-sparkle" style={{ animationDelay: `${i * 0.3}s` }}>
              <polygon points={getStarPoints(star.x, star.y, star.s)} fill="#F59E0B" />
            </g>
          ))}
          <path d="M15 80 Q30 72 50 78 Q70 84 85 76" fill="none" stroke="#86EFAC" strokeWidth="2" opacity="0.3" />
        </svg>
      )
    default:
      return <Mascot mood="idle" size={120} />
  }
}

function getStarPoints(cx: number, cy: number, r: number): string {
  const points: string[] = []
  for (let i = 0; i < 10; i++) {
    const angle = (i * 36 - 90) * (Math.PI / 180)
    const radius = i % 2 === 0 ? r : r * 0.4
    points.push(`${cx + radius * Math.cos(angle)},${cy + radius * Math.sin(angle)}`)
  }
  return points.join(' ')
}

function seededShuffle<T>(arr: T[], seed: number): T[] {
  const a = [...arr]
  let s = seed
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647
    const j = s % (i + 1)
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function InteractiveStoryPage() {
  const [pageIdx, setPageIdx] = useState(0)
  const [readMode, setReadMode] = useState(false)
  const [highlightIdx, setHighlightIdx] = useState(-1)
  const [showMiniGame, setShowMiniGame] = useState(false)
  const [scrambledLetters, setScrambledLetters] = useState<string[]>([])
  const [builtWord, setBuiltWord] = useState<string[]>([])
  const [miniGameComplete, setMiniGameComplete] = useState(false)
  const [showReward, setShowReward] = useState(false)
  const [storyComplete, setStoryComplete] = useState(false)

  const currentPage = STORY_PAGES[pageIdx]
  const isLastPage = pageIdx === STORY_PAGES.length - 1
  const isDarkPage = currentPage.bgColor === '#1E3A5F'

  const startReadMode = useCallback(() => {
    setReadMode(true)
    setHighlightIdx(0)
    playClick()
  }, [])

  useEffect(() => {
    if (!readMode || highlightIdx < 0) return
    const words = currentPage.kazakh.split(' ')
    if (highlightIdx >= words.length) {
      setReadMode(false)
      setHighlightIdx(-1)
      return
    }
    const timer = setTimeout(() => {
      playPop()
      setHighlightIdx((i) => i + 1)
    }, 600)
    return () => clearTimeout(timer)
  }, [readMode, highlightIdx, currentPage.kazakh])

  const startMiniGame = useCallback(() => {
    const word = currentPage.miniGameWord
    setScrambledLetters(seededShuffle(word.split(''), currentPage.id * 31 + word.length))
    setBuiltWord([])
    setMiniGameComplete(false)
    setShowMiniGame(true)
    playClick()
  }, [currentPage])

  const handleLetterTap = useCallback((letter: string, idx: number) => {
    const target = currentPage.miniGameWord
    const nextPos = builtWord.length
    if (letter === target[nextPos]) {
      const newBuilt = [...builtWord, letter]
      setBuiltWord(newBuilt)
      const newScrambled = [...scrambledLetters]
      newScrambled.splice(idx, 1)
      setScrambledLetters(newScrambled)
      playPop()

      if (newBuilt.length === target.length) {
        setMiniGameComplete(true)
        playSuccess()
        addWord(target)
        readStoryPage()
        setTimeout(() => {
          setShowReward(true)
        }, 300)
      }
    } else {
      playError()
    }
  }, [builtWord, scrambledLetters, currentPage])

  const goToNextPage = useCallback(() => {
    if (isLastPage) {
      setStoryComplete(true)
      playReward()
      setShowReward(true)
      return
    }
    setPageIdx((i) => i + 1)
    setShowMiniGame(false)
    setMiniGameComplete(false)
    playClick()
  }, [isLastPage])

  const goToPrevPage = useCallback(() => {
    if (pageIdx > 0) {
      setPageIdx((i) => i - 1)
      setShowMiniGame(false)
      setMiniGameComplete(false)
      playClick()
    }
  }, [pageIdx])

  const restartStory = useCallback(() => {
    setPageIdx(0)
    setShowMiniGame(false)
    setMiniGameComplete(false)
    setStoryComplete(false)
    setShowReward(false)
  }, [])

  if (storyComplete) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center gap-6 px-6" style={{
        background: 'linear-gradient(180deg, #E9D5FF 0%, #FFF8F0 100%)',
      }}>
        <Mascot mood="celebrating" size={140} />
        <div className="text-center animate-bounce-in">
          <h2 className="text-3xl font-extrabold text-deep-blue">
            {'\u0415\u0440\u0442\u0435\u0433\u0456 \u0431\u0456\u0442\u0442\u0456!'}
          </h2>
          <p className="text-lg text-deep-blue/60 mt-2">
            {"You've completed Bota's adventure!"}
          </p>
        </div>
        <div className="flex gap-4">
          <button
            onClick={restartStory}
            className="px-6 py-3 rounded-2xl text-base font-bold text-white shadow-xl hover:scale-105 active:scale-95 active:translate-y-1 transition-all"
            style={{
              background: 'linear-gradient(135deg, #F59E0B, #D97706)',
              boxShadow: '0 6px 0 #B45309, 0 8px 20px rgba(0,0,0,0.15)',
            }}
          >
            {'\u049A\u0430\u0439\u0442\u0430 \u043E\u049B\u0443'}
          </button>
          <a
            href="/"
            className="px-6 py-3 rounded-2xl text-base font-bold text-white shadow-xl hover:scale-105 active:scale-95 active:translate-y-1 transition-all inline-block"
            style={{
              background: 'linear-gradient(135deg, #2DD4BF, #14B8A6)',
              boxShadow: '0 6px 0 #0D9488, 0 8px 20px rgba(0,0,0,0.15)',
            }}
          >
            {'\u04AE\u0439\u0433\u0435'}
          </a>
        </div>
        <RewardBurst show={showReward} onComplete={() => setShowReward(false)} />
      </div>
    )
  }

  return (
    <div className="min-h-dvh flex flex-col" style={{
      background: currentPage.bgColor,
      transition: 'background-color 0.6s ease',
    }}>
      <PageHeader title={`${pageIdx + 1} / ${STORY_PAGES.length}`} />

      <div className="flex-1 flex flex-col items-center justify-center px-4 gap-4">
        {!showMiniGame ? (
          <>
            {/* Story illustration */}
            <div className="animate-bounce-in">
              <StoryIllustration character={currentPage.character} />
            </div>

            {/* Story text - English */}
            <p className={`text-center text-lg font-medium px-4 max-w-sm leading-relaxed ${isDarkPage ? 'text-white/90' : 'text-deep-blue'}`}>
              {currentPage.text}
            </p>

            {/* Story text - Kazakh with highlights */}
            <div className="text-center px-4 max-w-sm">
              {currentPage.kazakh.split(' ').map((word, i) => (
                <span
                  key={i}
                  className={`
                    inline-block mx-0.5 text-base font-bold transition-all duration-300
                    ${isDarkPage ? 'text-gold' : 'text-deep-blue/80'}
                    ${readMode && i === highlightIdx ? 'scale-125 text-coral' : ''}
                    ${currentPage.highlightWords.some((hw) => word.includes(hw))
                      ? `underline decoration-2 ${isDarkPage ? 'decoration-gold' : 'decoration-turquoise'} underline-offset-4`
                      : ''
                    }
                  `}
                  style={readMode && i === highlightIdx ? { transform: 'scale(1.2)' } : {}}
                >
                  {word}{' '}
                </span>
              ))}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3 mt-2">
              <button
                onClick={startReadMode}
                className="px-5 py-3 rounded-2xl text-sm font-bold text-white shadow-xl hover:scale-105 active:scale-95 active:translate-y-1 transition-all"
                style={{
                  background: 'linear-gradient(135deg, #FB7185, #E11D48)',
                  boxShadow: '0 4px 0 #BE123C, 0 6px 16px rgba(0,0,0,0.12)',
                }}
              >
                {'\u041E\u049B\u0443'}
              </button>
              <button
                onClick={startMiniGame}
                className="px-5 py-3 rounded-2xl text-sm font-bold text-white shadow-xl hover:scale-105 active:scale-95 active:translate-y-1 transition-all"
                style={{
                  background: 'linear-gradient(135deg, #2DD4BF, #14B8A6)',
                  boxShadow: '0 4px 0 #0D9488, 0 6px 16px rgba(0,0,0,0.12)',
                }}
              >
                {'\u0421\u04E9\u0437 \u043E\u0439\u044B\u043D\u044B'}
              </button>
            </div>
          </>
        ) : (
          /* Mini-game: build the word */
          <div className="flex flex-col items-center gap-6 animate-slide-up">
            <p className={`text-sm font-medium ${isDarkPage ? 'text-white/70' : 'text-deep-blue/70'}`}>
              {'\u0421\u04E9\u0437\u0434\u0456 \u049B\u04B1\u0440\u0430\u04A3\u044B\u0437:'}
            </p>

            {/* Target word slots */}
            <div className="flex gap-2">
              {currentPage.miniGameWord.split('').map((letter, i) => (
                <div
                  key={i}
                  className={`
                    w-12 h-14 rounded-xl flex items-center justify-center text-2xl font-extrabold
                    transition-all duration-200
                    ${builtWord[i]
                      ? 'bg-turquoise text-white shadow-md scale-105'
                      : `border-2 border-dashed ${isDarkPage ? 'border-white/30 text-white/20' : 'border-deep-blue/20 text-deep-blue/20'}`
                    }
                  `}
                >
                  {builtWord[i] || letter}
                </div>
              ))}
            </div>

            {/* Scrambled letters */}
            {!miniGameComplete && (
              <div className="flex flex-wrap gap-2 justify-center">
                {scrambledLetters.map((letter, i) => (
                  <LetterTile
                    key={`${letter}-${i}`}
                    letter={letter}
                    size="md"
                    color="#F59E0B"
                    onClick={() => handleLetterTap(letter, i)}
                  />
                ))}
              </div>
            )}

            {/* Mini-game complete */}
            {miniGameComplete && (
              <div className="text-center animate-bounce-in">
                <Mascot mood="celebrating" size={80} />
                <p className={`text-xl font-extrabold mt-2 ${isDarkPage ? 'text-gold' : 'text-deep-blue'}`}>
                  {'\u041A\u0435\u0440\u0435\u043C\u0435\u0442!'}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4">
        <button
          onClick={goToPrevPage}
          disabled={pageIdx === 0}
          className={`
            w-14 h-14 rounded-full flex items-center justify-center
            shadow-lg transition-all duration-200 hover:scale-110 active:scale-95 active:translate-y-1
            ${pageIdx === 0 ? 'opacity-30' : ''}
          `}
          style={{
            backgroundColor: 'rgba(255,255,255,0.85)',
            boxShadow: '0 4px 0 rgba(0,0,0,0.1), 0 6px 16px rgba(0,0,0,0.08)',
          }}
          aria-label="Previous page"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round">
            <path d="M13 4L7 10L13 16" />
          </svg>
        </button>

        {/* Page dots */}
        <div className="flex gap-2">
          {STORY_PAGES.map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                i === pageIdx ? 'scale-125' : 'opacity-40'
              }`}
              style={{ backgroundColor: i === pageIdx ? '#F59E0B' : (isDarkPage ? 'white' : '#1E3A5F') }}
            />
          ))}
        </div>

        <button
          onClick={miniGameComplete || !showMiniGame ? goToNextPage : startMiniGame}
          className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110 active:scale-95 active:translate-y-1"
          style={{
            backgroundColor: 'rgba(255,255,255,0.85)',
            boxShadow: '0 4px 0 rgba(0,0,0,0.1), 0 6px 16px rgba(0,0,0,0.08)',
          }}
          aria-label="Next page"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#1E3A5F" strokeWidth="2.5" strokeLinecap="round">
            <path d="M7 4L13 10L7 16" />
          </svg>
        </button>
      </nav>

      <RewardBurst show={showReward} onComplete={() => setShowReward(false)} />
    </div>
  )
}
