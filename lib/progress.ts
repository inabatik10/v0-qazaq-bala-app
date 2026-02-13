// Qazaq Bala - Progress & State Management (localStorage-based)

export interface UserProgress {
  wordsLearned: string[]
  syllablesFormed: string[]
  starsEarned: number
  lessonsCompleted: number
  lottoRoundsWon: number
  storyPagesRead: number
  roadmapUnlocked: number
  totalPlayTimeMs: number
  sessionsCount: number
  lastPlayedAt: string
  dailyPlayLog: Record<string, number> // date -> minutes
  pin: string // parental PIN
  screenTimeLimitMin: number
}

const STORAGE_KEY = 'qazaq-bala-progress'

const DEFAULT_PROGRESS: UserProgress = {
  wordsLearned: [],
  syllablesFormed: [],
  starsEarned: 0,
  lessonsCompleted: 0,
  lottoRoundsWon: 0,
  storyPagesRead: 0,
  roadmapUnlocked: 3, // first 3 nodes unlocked by default
  totalPlayTimeMs: 0,
  sessionsCount: 0,
  lastPlayedAt: new Date().toISOString(),
  dailyPlayLog: {},
  pin: '1234',
  screenTimeLimitMin: 30,
}

export function getProgress(): UserProgress {
  if (typeof window === 'undefined') return DEFAULT_PROGRESS
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return DEFAULT_PROGRESS
    return { ...DEFAULT_PROGRESS, ...JSON.parse(stored) }
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // localStorage might be full or unavailable
  }
}

export function updateProgress(updates: Partial<UserProgress>): UserProgress {
  const current = getProgress()
  const updated = { ...current, ...updates }
  saveProgress(updated)
  return updated
}

export function addWord(word: string): UserProgress {
  const current = getProgress()
  if (!current.wordsLearned.includes(word)) {
    current.wordsLearned.push(word)
    current.starsEarned += 1
  }
  saveProgress(current)
  return current
}

export function addSyllable(syllable: string): UserProgress {
  const current = getProgress()
  if (!current.syllablesFormed.includes(syllable)) {
    current.syllablesFormed.push(syllable)
    current.starsEarned += 1
  }
  saveProgress(current)
  return current
}

export function completeLesson(): UserProgress {
  const current = getProgress()
  current.lessonsCompleted += 1
  current.starsEarned += 3
  if (current.roadmapUnlocked < 10) {
    current.roadmapUnlocked += 1
  }
  saveProgress(current)
  return current
}

export function winLottoRound(): UserProgress {
  const current = getProgress()
  current.lottoRoundsWon += 1
  current.starsEarned += 2
  saveProgress(current)
  return current
}

export function readStoryPage(): UserProgress {
  const current = getProgress()
  current.storyPagesRead += 1
  current.starsEarned += 1
  saveProgress(current)
  return current
}

export function addPlayTime(ms: number): void {
  const current = getProgress()
  current.totalPlayTimeMs += ms
  const today = new Date().toISOString().slice(0, 10)
  current.dailyPlayLog[today] =
    (current.dailyPlayLog[today] || 0) + Math.round(ms / 60000)
  saveProgress(current)
}

export function checkPin(pin: string): boolean {
  const current = getProgress()
  return current.pin === pin
}

export function setPin(newPin: string): void {
  updateProgress({ pin: newPin })
}

export function resetProgress(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}
