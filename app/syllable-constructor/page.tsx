'use client'

import { useCallback, useEffect, useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Mascot } from '@/components/mascot'
import { CloudPlatform } from '@/components/cloud-platform'
import { RewardBurst } from '@/components/reward-burst'
import { playPop, playMerge, playSuccess, playReward } from '@/lib/sounds'
import { CONSONANTS, VOWELS, SYLLABLE_WORDS, type SyllableResult } from '@/lib/game-data'
import { addSyllable, addWord, getProgress } from '@/lib/progress'

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export default function SyllableConstructorPage() {
  const [consonantIdx, setConsonantIdx] = useState(0)
  const [vowelIdx, setVowelIdx] = useState(0)
  const [consonants] = useState(() => shuffle(CONSONANTS))
  const [vowels] = useState(() => shuffle(VOWELS))
  const [merging, setMerging] = useState(false)
  const [merged, setMerged] = useState(false)
  const [currentResult, setCurrentResult] = useState<SyllableResult | null>(null)
  const [mascotMood, setMascotMood] = useState<'idle' | 'happy' | 'celebrating' | 'thinking'>('idle')
  const [showReward, setShowReward] = useState(false)
  const [syllablesFormed, setSyllablesFormed] = useState(0)
  const [approaching, setApproaching] = useState(false)

  useEffect(() => {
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

  return (
    <div className="min-h-dvh flex flex-col" style={{
      background: 'linear-gradient(180deg, #E0F7FA 0%, #B2EBF2 30%, #E8F5E9 70%, #FFF8F0 100%)',
    }}>
      <PageHeader title="Syllable Constructor" />

      {/* Progress bar */}
      <div className="px-6 mb-2">
        <div className="h-3 rounded-full bg-white/60 overflow-hidden shadow-inner">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out"
            style={{
              width: `${progressPercent}%`,
              background: 'linear-gradient(90deg, #2DD4BF, #86EFAC)',
            }}
          />
        </div>
        <p className="text-xs text-deep-blue/60 text-center mt-1">
          {syllablesFormed} / 20 syllables
        </p>
      </div>

      {/* Game area */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 gap-6">
        {!merged ? (
          <>
            {/* Instruction */}
            <p className="text-sm text-deep-blue/70 font-medium text-center">
              Tap letters to cycle, then press Merge!
            </p>

            {/* Letter platforms */}
            <div className="flex items-center justify-center gap-2 w-full max-w-sm">
              {/* Consonant cloud */}
              <div className={`transition-transform duration-400 ${approaching ? 'translate-x-6' : ''} ${merging ? 'translate-x-12 scale-110' : ''}`}>
                <CloudPlatform side="left">
                  <button
                    onClick={cycleConsonant}
                    className="w-20 h-20 flex items-center justify-center rounded-2xl text-5xl font-extrabold text-deep-blue game-tile select-none transition-transform active:scale-90 hover:scale-105"
                    aria-label={`Consonant: ${currentConsonant}. Tap to change.`}
                  >
                    {currentConsonant}
                  </button>
                </CloudPlatform>
              </div>

              {/* Merge button */}
              <button
                onClick={doMerge}
                className={`
                  w-16 h-16 rounded-full flex items-center justify-center
                  shadow-lg transition-all duration-200
                  hover:scale-110 active:scale-95
                  ${approaching || merging ? 'scale-125 rotate-180' : ''}
                `}
                style={{
                  backgroundColor: '#F59E0B',
                  boxShadow: '0 4px 0 #D97706, 0 6px 16px rgba(0,0,0,0.15)',
                }}
                aria-label="Merge letters into syllable"
              >
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                  <path d="M4 14 L24 14" />
                  <path d="M14 4 L14 24" />
                </svg>
              </button>

              {/* Vowel cloud */}
              <div className={`transition-transform duration-400 ${approaching ? '-translate-x-6' : ''} ${merging ? '-translate-x-12 scale-110' : ''}`}>
                <CloudPlatform side="right">
                  <button
                    onClick={cycleVowel}
                    className="w-20 h-20 flex items-center justify-center rounded-2xl text-5xl font-extrabold text-coral game-tile select-none transition-transform active:scale-90 hover:scale-105"
                    aria-label={`Vowel: ${currentVowel}. Tap to change.`}
                  >
                    {currentVowel}
                  </button>
                </CloudPlatform>
              </div>
            </div>

            {/* Preview */}
            <div className="text-center">
              <span className="text-2xl font-bold text-deep-blue/40">
                {currentConsonant + currentVowel}
              </span>
            </div>
          </>
        ) : (
          /* Merged result */
          <div className="flex flex-col items-center gap-4 animate-bounce-in">
            <div
              className="w-36 h-36 rounded-3xl flex items-center justify-center shadow-xl"
              style={{
                background: 'linear-gradient(135deg, #2DD4BF, #86EFAC)',
                boxShadow: '0 8px 0 rgba(0,0,0,0.12), 0 12px 30px rgba(0,0,0,0.15)',
              }}
            >
              <span className="text-5xl font-extrabold text-white">{currentResult?.syllable}</span>
            </div>

            {currentResult && SYLLABLE_WORDS[syllable] && (
              <div className="text-center animate-slide-up">
                <p className="text-3xl font-extrabold text-deep-blue">{currentResult.word}</p>
                <p className="text-lg text-deep-blue/60 mt-1">{currentResult.meaning}</p>
                <span
                  className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: getCategoryColor(currentResult.category) }}
                >
                  {currentResult.category}
                </span>
              </div>
            )}

            <button
              onClick={nextRound}
              className="mt-4 px-8 py-3 rounded-2xl text-lg font-bold text-white shadow-lg hover:scale-105 active:scale-95 transition-transform"
              style={{
                backgroundColor: '#2DD4BF',
                boxShadow: '0 4px 0 #14B8A6, 0 6px 16px rgba(0,0,0,0.12)',
              }}
            >
              Next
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
