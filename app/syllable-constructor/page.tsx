'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Mascot } from '@/components/mascot'
import { CloudPlatform } from '@/components/cloud-platform'
import { RewardBurst } from '@/components/reward-burst'
import { playPop, playMerge, playSuccess, playReward } from '@/lib/sounds'
import { CONSONANTS, VOWELS, SYLLABLE_WORDS, type SyllableResult } from '@/lib/game-data'
import { addSyllable, addWord, getProgress } from '@/lib/progress'

function SteppeProgress({ percent }: { percent: number }) {
  return (
    <div className="px-6 mb-3">
      <div className="relative h-5 rounded-full overflow-hidden" style={{ backgroundColor: '#D4E7D4' }}>
        {/* Grass/steppe texture */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 20" preserveAspectRatio="none" aria-hidden="true">
          {Array.from({ length: 20 }, (_, i) => (
            <path key={i} d={`M${i * 20 + 5},20 Q${i * 20 + 8},${10 + (i % 3) * 3} ${i * 20 + 12},20`} stroke="#8FBC8F" strokeWidth="1.5" fill="none" opacity="0.4" />
          ))}
        </svg>
        {/* Path fill */}
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-700 ease-out"
          style={{
            width: `${percent}%`,
            background: 'linear-gradient(90deg, #86EFAC 0%, #2DD4BF 50%, #F59E0B 100%)',
          }}
        />
        {/* Walking mascot indicator */}
        {percent > 0 && (
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-all duration-700"
            style={{ left: `${Math.min(percent, 97)}%` }}
          >
            <div className="w-4 h-4 rounded-full bg-gold border-2 border-white shadow-md" />
          </div>
        )}
      </div>
      <p className="text-xs text-deep-blue/50 text-center mt-1 font-medium">
        {Math.round(percent)}% - Steppe journey
      </p>
    </div>
  )
}

export default function SyllableConstructorPage() {
  const [consonantIdx, setConsonantIdx] = useState(0)
  const [vowelIdx, setVowelIdx] = useState(0)
  const [mounted, setMounted] = useState(false)
  const [merging, setMerging] = useState(false)
  const [merged, setMerged] = useState(false)
  const [currentResult, setCurrentResult] = useState<SyllableResult | null>(null)
  const [mascotMood, setMascotMood] = useState<'idle' | 'happy' | 'celebrating' | 'thinking'>('idle')
  const [showReward, setShowReward] = useState(false)
  const [syllablesFormed, setSyllablesFormed] = useState(0)
  const [approaching, setApproaching] = useState(false)

  // Deterministic order -- avoid hydration mismatch from Math.random()
  const consonants = useMemo(() => CONSONANTS, [])
  const vowels = useMemo(() => VOWELS, [])

  useEffect(() => {
    setMounted(true)
    setSyllablesFormed(getProgress().syllablesFormed.length)
  }, [])

  const currentConsonant = consonants[consonantIdx % consonants.length]
  const currentVowel = vowels[vowelIdx % vowels.length]
  const syllable = currentConsonant + currentVowel

  const cycleConsonant = useCallback(() => {
    if (merging || merged) return
    playPop()
    setConsonantIdx((i) => i + 1)
  }, [merging, merged])

  const cycleVowel = useCallback(() => {
    if (merging || merged) return
    playPop()
    setVowelIdx((i) => i + 1)
  }, [merging, merged])

  const doMerge = useCallback(() => {
    if (merging || merged) return
    setApproaching(true)
    setMascotMood('thinking')

    setTimeout(() => {
      playMerge()
      setMerging(true)
      setApproaching(false)

      setTimeout(() => {
        setMerging(false)
        setMerged(true)

        const result = SYLLABLE_WORDS[syllable] || {
          syllable,
          word: syllable,
          meaning: 'Great syllable!',
          category: 'practice',
        }
        setCurrentResult(result)
        addSyllable(syllable)
        if (SYLLABLE_WORDS[syllable]) {
          addWord(SYLLABLE_WORDS[syllable].word)
        }
        setSyllablesFormed((s) => s + 1)

        playSuccess()
        setMascotMood('celebrating')
        setShowReward(true)
      }, 500)
    }, 400)
  }, [merging, merged, syllable])

  const nextRound = useCallback(() => {
    setMerged(false)
    setCurrentResult(null)
    setMascotMood('idle')
    setConsonantIdx((i) => i + 1)
    setVowelIdx((i) => i + 1)
    playPop()
  }, [])

  const progressPercent = Math.min((syllablesFormed / 20) * 100, 100)

  if (!mounted) {
    return (
      <div className="min-h-dvh flex items-center justify-center" style={{
        background: 'linear-gradient(180deg, #E0F7FA 0%, #B2EBF2 30%, #E8F5E9 70%, #FFF8F0 100%)',
      }}>
        <Mascot mood="idle" size={100} />
      </div>
    )
  }

  return (
    <div className="min-h-dvh flex flex-col" style={{
      background: 'linear-gradient(180deg, #E0F7FA 0%, #B2EBF2 30%, #E8F5E9 70%, #FFF8F0 100%)',
    }}>
      <PageHeader title="Syllable Constructor" />

      {/* Steppe progress bar */}
      <SteppeProgress percent={progressPercent} />

      {/* Game area */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 gap-6">
        {!merged ? (
          <>
            {/* Instruction */}
            <p className="text-sm text-deep-blue/70 font-medium text-center">
              {'Tap letters, then press Merge! \u2014 \u04D8\u0440\u0456\u043F\u0442\u0435\u0440\u0434\u0456 \u0431\u0430\u0441\u044B\u04A3\u044B\u0437!'}
            </p>

            {/* Letter platforms */}
            <div className="flex items-center justify-center gap-2 w-full max-w-sm">
              {/* Consonant cloud */}
              <div className={`transition-transform duration-400 ${approaching ? 'translate-x-6' : ''} ${merging ? 'translate-x-12 scale-110' : ''}`}>
                <CloudPlatform side="left">
                  <button
                    onClick={cycleConsonant}
                    className="w-24 h-24 flex items-center justify-center rounded-3xl text-5xl font-extrabold text-deep-blue game-tile select-none transition-all active:scale-90 hover:scale-105"
                    style={{
                      backgroundColor: 'white',
                      boxShadow: '0 6px 0 rgba(30,58,95,0.15), 0 10px 25px rgba(0,0,0,0.1)',
                      border: '3px solid #2DD4BF',
                    }}
                    aria-label={`Consonant: ${currentConsonant}. Tap to change.`}
                  >
                    {currentConsonant}
                  </button>
                </CloudPlatform>
              </div>

              {/* Merge button -- large gradient "play" style */}
              <button
                onClick={doMerge}
                className={`
                  w-18 h-18 rounded-full flex items-center justify-center
                  shadow-xl transition-all duration-200
                  hover:scale-110 active:scale-95 active:translate-y-1
                  ${approaching || merging ? 'scale-125 rotate-180' : ''}
                `}
                style={{
                  width: 72,
                  height: 72,
                  background: 'linear-gradient(135deg, #F59E0B, #FB7185)',
                  boxShadow: '0 6px 0 #D97706, 0 8px 20px rgba(0,0,0,0.2)',
                }}
                aria-label="Merge letters into syllable"
              >
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="white" strokeWidth="3.5" strokeLinecap="round">
                  <path d="M5 15 L25 15" />
                  <path d="M15 5 L15 25" />
                </svg>
              </button>

              {/* Vowel cloud */}
              <div className={`transition-transform duration-400 ${approaching ? '-translate-x-6' : ''} ${merging ? '-translate-x-12 scale-110' : ''}`}>
                <CloudPlatform side="right">
                  <button
                    onClick={cycleVowel}
                    className="w-24 h-24 flex items-center justify-center rounded-3xl text-5xl font-extrabold text-coral game-tile select-none transition-all active:scale-90 hover:scale-105"
                    style={{
                      backgroundColor: 'white',
                      boxShadow: '0 6px 0 rgba(251,113,133,0.25), 0 10px 25px rgba(0,0,0,0.1)',
                      border: '3px solid #FB7185',
                    }}
                    aria-label={`Vowel: ${currentVowel}. Tap to change.`}
                  >
                    {currentVowel}
                  </button>
                </CloudPlatform>
              </div>
            </div>

            {/* Preview */}
            <div className="text-center">
              <span className="text-3xl font-extrabold text-deep-blue/30 tracking-widest">
                {currentConsonant + currentVowel}
              </span>
            </div>
          </>
        ) : (
          /* Merged result */
          <div className="flex flex-col items-center gap-5 animate-bounce-in">
            {/* Ram horn ornament border around result */}
            <div className="relative">
              {/* Qoshqar Muiz decorative corners */}
              <svg className="absolute -top-3 -left-3 w-8 h-8 text-gold" viewBox="0 0 30 30" aria-hidden="true">
                <path d="M25 5 Q5 5 5 25 Q12 18 20 12 Q28 6 25 5Z" fill="currentColor" opacity="0.5" />
              </svg>
              <svg className="absolute -top-3 -right-3 w-8 h-8 text-gold" viewBox="0 0 30 30" aria-hidden="true">
                <path d="M5 5 Q25 5 25 25 Q18 18 10 12 Q2 6 5 5Z" fill="currentColor" opacity="0.5" />
              </svg>
              <svg className="absolute -bottom-3 -left-3 w-8 h-8 text-gold" viewBox="0 0 30 30" aria-hidden="true">
                <path d="M25 25 Q5 25 5 5 Q12 12 20 18 Q28 24 25 25Z" fill="currentColor" opacity="0.5" />
              </svg>
              <svg className="absolute -bottom-3 -right-3 w-8 h-8 text-gold" viewBox="0 0 30 30" aria-hidden="true">
                <path d="M5 25 Q25 25 25 5 Q18 12 10 18 Q2 24 5 25Z" fill="currentColor" opacity="0.5" />
              </svg>

              <div
                className="w-40 h-40 rounded-3xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #2DD4BF, #86EFAC)',
                  boxShadow: '0 8px 0 rgba(0,0,0,0.12), 0 14px 35px rgba(0,0,0,0.15)',
                }}
              >
                <span className="text-5xl font-extrabold text-white drop-shadow-md">{currentResult?.syllable}</span>
              </div>
            </div>

            {currentResult && SYLLABLE_WORDS[syllable] && (
              <div className="text-center animate-slide-up">
                <p className="text-3xl font-extrabold text-deep-blue">{currentResult.word}</p>
                <p className="text-lg text-deep-blue/60 mt-1">{currentResult.meaning}</p>
                <span
                  className="inline-block mt-2 px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-sm"
                  style={{ backgroundColor: getCategoryColor(currentResult.category) }}
                >
                  {currentResult.category}
                </span>
              </div>
            )}

            {/* "Keremет! (Awesome!)" */}
            <p className="text-lg font-bold text-gold animate-bounce">
              {'\u041A\u0435\u0440\u0435\u043C\u0435\u0442! \u2014 Awesome!'}
            </p>

            {/* "Алға" (Forward) button */}
            <button
              onClick={nextRound}
              className="mt-2 px-10 py-4 rounded-2xl text-lg font-bold text-white shadow-xl hover:scale-105 active:scale-95 active:translate-y-1 transition-all"
              style={{
                background: 'linear-gradient(135deg, #2DD4BF, #14B8A6)',
                boxShadow: '0 6px 0 #0D9488, 0 8px 20px rgba(0,0,0,0.15)',
              }}
            >
              {'\u0410\u043B\u0493\u0430 \u2192'}
            </button>
          </div>
        )}
      </div>

      {/* Mascot */}
      <div className="flex justify-center pb-4">
        <Mascot mood={mascotMood} size={80} />
      </div>

      <RewardBurst show={showReward} onComplete={() => setShowReward(false)} />
    </div>
  )
}

function getCategoryColor(category: string): string {
  const map: Record<string, string> = {
    family: '#FB7185',
    nature: '#2DD4BF',
    animals: '#F59E0B',
    food: '#86EFAC',
    culture: '#E9D5FF',
    greetings: '#2DD4BF',
    body: '#FB7185',
    practice: '#94A3B8',
  }
  return map[category] || '#94A3B8'
}
