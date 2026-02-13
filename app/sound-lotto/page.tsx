'use client'

import { useCallback, useEffect, useState } from 'react'
import { PageHeader } from '@/components/page-header'
import { Mascot } from '@/components/mascot'
import { AnimalCard } from '@/components/animal-card'
import { RewardBurst } from '@/components/reward-burst'
import { playAnimalSound, playSuccess, playError, playReward } from '@/lib/sounds'
import { LOTTO_ROUNDS, type LottoCard } from '@/lib/game-data'
import { winLottoRound, addWord } from '@/lib/progress'

export default function SoundLottoPage() {
  const [roundIdx, setRoundIdx] = useState(0)
  const [targetIdx, setTargetIdx] = useState(0)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [correctId, setCorrectId] = useState<string | null>(null)
  const [wrongId, setWrongId] = useState<string | null>(null)
  const [mascotMood, setMascotMood] = useState<'idle' | 'happy' | 'celebrating' | 'thinking'>('idle')
  const [showReward, setShowReward] = useState(false)
  const [score, setScore] = useState(0)
  const [roundComplete, setRoundComplete] = useState(false)
  const [gameComplete, setGameComplete] = useState(false)
  const [soundPlaying, setSoundPlaying] = useState(false)

  const currentRound = LOTTO_ROUNDS[roundIdx % LOTTO_ROUNDS.length]
  const targetCard = currentRound[targetIdx % currentRound.length]

  const playTargetSound = useCallback(() => {
    setSoundPlaying(true)
    playAnimalSound(targetCard.soundType)
    setTimeout(() => setSoundPlaying(false), 1000)
  }, [targetCard])

  useEffect(() => {
    if (!roundComplete && !gameComplete) {
      const timer = setTimeout(() => playTargetSound(), 500)
      return () => clearTimeout(timer)
    }
  }, [roundIdx, targetIdx, roundComplete, gameComplete, playTargetSound])

  const handleCardClick = useCallback((card: LottoCard) => {
    if (roundComplete || gameComplete) return
    setSelectedId(card.id)

    if (card.soundType === targetCard.soundType) {
      setCorrectId(card.id)
      setWrongId(null)
      setMascotMood('celebrating')
      playSuccess()
      setScore((s) => s + 1)
      addWord(card.kazakh)
      winLottoRound()

      setTimeout(() => {
        setShowReward(true)
        setRoundComplete(true)
      }, 500)
    } else {
      setWrongId(card.id)
      setCorrectId(null)
      setMascotMood('thinking')
      playError()
      setTimeout(() => {
        setWrongId(null)
        setSelectedId(null)
        setMascotMood('idle')
      }, 800)
    }
  }, [roundComplete, gameComplete, targetCard])

  const nextRound = useCallback(() => {
    setSelectedId(null)
    setCorrectId(null)
    setWrongId(null)
    setRoundComplete(false)
    setMascotMood('idle')

    const nextTarget = (targetIdx + 1) % currentRound.length
    if (nextTarget === 0) {
      const nextRoundIdx = roundIdx + 1
      if (nextRoundIdx >= LOTTO_ROUNDS.length) {
        setGameComplete(true)
        setMascotMood('celebrating')
        playReward()
        setShowReward(true)
        return
      }
      setRoundIdx(nextRoundIdx)
      setTargetIdx(0)
    } else {
      setTargetIdx(nextTarget)
    }
  }, [targetIdx, currentRound.length, roundIdx])

  const restartGame = useCallback(() => {
    setRoundIdx(0)
    setTargetIdx(0)
    setSelectedId(null)
    setCorrectId(null)
    setWrongId(null)
    setRoundComplete(false)
    setGameComplete(false)
    setMascotMood('idle')
    setScore(0)
    setShowReward(false)
  }, [])

  return (
    <div className="min-h-dvh flex flex-col" style={{
      background: 'linear-gradient(180deg, #FFF1F2 0%, #FECDD3 30%, #FFF8F0 100%)',
    }}>
      <PageHeader title={'\u0414\u044B\u0431\u044B\u0441 \u041B\u043E\u0442\u043E'} />

      {/* Score */}
      <div className="flex items-center justify-center gap-2 mb-2">
        <div className="flex items-center gap-1.5 px-5 py-2 rounded-full bg-white/80 shadow-md">
          <svg width="22" height="22" viewBox="0 0 22 22" fill="#F59E0B" aria-hidden="true">
            <polygon points="11,1 13.5,8 21,8 15,12 17,20 11,15 5,20 7,12 1,8 8.5,8" />
          </svg>
          <span className="text-xl font-extrabold text-deep-blue">{score}</span>
        </div>
      </div>

      {gameComplete ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-6 px-6">
          <Mascot mood="celebrating" size={140} />
          <div className="text-center animate-bounce-in">
            <h2 className="text-3xl font-extrabold text-deep-blue">
              {'\u0422\u0430\u043C\u0430\u0448\u0430!'}
            </h2>
            <p className="text-lg text-deep-blue/60 mt-2">
              You matched all the sounds!
            </p>
            <p className="text-2xl font-bold text-gold mt-2">{score} {'\u0436\u04B1\u043B\u0434\u044B\u0437'} earned</p>
          </div>
          <button
            onClick={restartGame}
            className="px-8 py-4 rounded-2xl text-lg font-bold text-white shadow-xl hover:scale-105 active:scale-95 active:translate-y-1 transition-all"
            style={{
              background: 'linear-gradient(135deg, #FB7185, #E11D48)',
              boxShadow: '0 6px 0 #BE123C, 0 8px 20px rgba(0,0,0,0.15)',
            }}
          >
            {'\u049A\u0430\u0439\u0442\u0430 \u043E\u0439\u043D\u0430\u0443'}
          </button>
        </div>
      ) : (
        <>
          {/* Sound prompt */}
          <div className="flex flex-col items-center gap-2 mb-4">
            <p className="text-sm text-deep-blue/70 font-medium">
              {'\u049A\u0430\u0439 \u0436\u0430\u043D\u0443\u0430\u0440 \u0434\u044B\u0431\u044B\u0441 \u0448\u044B\u0493\u0430\u0440\u0430\u0434\u044B?'}
            </p>
            <button
              onClick={playTargetSound}
              className={`
                w-18 h-18 rounded-full flex items-center justify-center
                shadow-xl transition-all duration-200
                hover:scale-110 active:scale-95 active:translate-y-1
                ${soundPlaying ? 'scale-110' : ''}
              `}
              style={{
                width: 72,
                height: 72,
                background: 'linear-gradient(135deg, #FB7185, #F43F5E)',
                boxShadow: '0 6px 0 #E11D48, 0 8px 20px rgba(0,0,0,0.15)',
              }}
              aria-label="Play sound again"
            >
              <svg width="30" height="30" viewBox="0 0 30 30" fill="white" aria-hidden="true">
                <path d="M9 6 L24 15 L9 24 Z" />
              </svg>
            </button>
            <p className="text-xs text-deep-blue/40">{'\u0422\u044B\u04A3\u0434\u0430\u0443 \u04AF\u0448\u0456\u043D \u0431\u0430\u0441\u044B\u04A3\u044B\u0437'}</p>
          </div>

          {/* Card grid */}
          <div className="flex-1 px-4 pb-4">
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
              {currentRound.map((card) => (
                <AnimalCard
                  key={card.id}
                  animal={card.id}
                  kazakh={card.kazakh}
                  onomatopoeia={card.onomatopoeia}
                  color={card.color}
                  selected={selectedId === card.id}
                  correct={
                    correctId === card.id ? true :
                    wrongId === card.id ? false :
                    null
                  }
                  onClick={() => handleCardClick(card)}
                />
              ))}
            </div>

            {roundComplete && (
              <div className="flex justify-center mt-4">
                <button
                  onClick={nextRound}
                  className="px-8 py-3 rounded-2xl text-lg font-bold text-white shadow-xl hover:scale-105 active:scale-95 active:translate-y-1 transition-all animate-bounce-in"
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
            <Mascot mood={mascotMood} size={70} />
          </div>
        </>
      )}

      <RewardBurst show={showReward} onComplete={() => setShowReward(false)} />
    </div>
  )
}
