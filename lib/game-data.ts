// Qazaq Bala - Kazakh Language Content Database

// ===== KAZAKH ALPHABET =====
export interface KazakhLetter {
  letter: string
  type: 'vowel' | 'consonant'
  isUnique: boolean // Unique to Kazakh (not in Russian)
  phonetic: string
}

export const KAZAKH_ALPHABET: KazakhLetter[] = [
  { letter: 'А', type: 'vowel', isUnique: false, phonetic: 'a' },
  { letter: 'Ә', type: 'vowel', isUnique: true, phonetic: 'ae' },
  { letter: 'Б', type: 'consonant', isUnique: false, phonetic: 'b' },
  { letter: 'В', type: 'consonant', isUnique: false, phonetic: 'v' },
  { letter: 'Г', type: 'consonant', isUnique: false, phonetic: 'g' },
  { letter: 'Ғ', type: 'consonant', isUnique: true, phonetic: 'gh' },
  { letter: 'Д', type: 'consonant', isUnique: false, phonetic: 'd' },
  { letter: 'Е', type: 'vowel', isUnique: false, phonetic: 'e' },
  { letter: 'Ж', type: 'consonant', isUnique: false, phonetic: 'zh' },
  { letter: 'З', type: 'consonant', isUnique: false, phonetic: 'z' },
  { letter: 'И', type: 'vowel', isUnique: false, phonetic: 'i' },
  { letter: 'І', type: 'vowel', isUnique: true, phonetic: 'ih' },
  { letter: 'К', type: 'consonant', isUnique: false, phonetic: 'k' },
  { letter: 'Қ', type: 'consonant', isUnique: true, phonetic: 'q' },
  { letter: 'Л', type: 'consonant', isUnique: false, phonetic: 'l' },
  { letter: 'М', type: 'consonant', isUnique: false, phonetic: 'm' },
  { letter: 'Н', type: 'consonant', isUnique: false, phonetic: 'n' },
  { letter: 'Ң', type: 'consonant', isUnique: true, phonetic: 'ng' },
  { letter: 'О', type: 'vowel', isUnique: false, phonetic: 'o' },
  { letter: 'Ө', type: 'vowel', isUnique: true, phonetic: 'oe' },
  { letter: 'П', type: 'consonant', isUnique: false, phonetic: 'p' },
  { letter: 'Р', type: 'consonant', isUnique: false, phonetic: 'r' },
  { letter: 'С', type: 'consonant', isUnique: false, phonetic: 's' },
  { letter: 'Т', type: 'consonant', isUnique: false, phonetic: 't' },
  { letter: 'У', type: 'vowel', isUnique: false, phonetic: 'u' },
  { letter: 'Ұ', type: 'vowel', isUnique: true, phonetic: 'oo' },
  { letter: 'Ү', type: 'vowel', isUnique: true, phonetic: 'ue' },
  { letter: 'Ф', type: 'consonant', isUnique: false, phonetic: 'f' },
  { letter: 'Х', type: 'consonant', isUnique: false, phonetic: 'kh' },
  { letter: 'Һ', type: 'consonant', isUnique: true, phonetic: 'h' },
  { letter: 'Ш', type: 'consonant', isUnique: false, phonetic: 'sh' },
  { letter: 'Ы', type: 'vowel', isUnique: false, phonetic: 'y' },
  { letter: 'Э', type: 'vowel', isUnique: false, phonetic: 'eh' },
]

export const UNIQUE_KAZAKH_LETTERS = KAZAKH_ALPHABET.filter((l) => l.isUnique)

// ===== SYLLABLE CONSTRUCTOR =====
export const CONSONANTS = ['Б', 'Д', 'Ж', 'К', 'Қ', 'Л', 'М', 'Н', 'С', 'Т']
export const VOWELS = ['А', 'Ә', 'Е', 'І', 'О', 'Ө', 'У', 'Ұ', 'Ү', 'Ы']

export interface SyllableResult {
  syllable: string
  word: string
  meaning: string
  category: string
}

export const SYLLABLE_WORDS: Record<string, SyllableResult> = {
  'БА': { syllable: 'БА', word: 'БАЛА', meaning: 'Child', category: 'family' },
  'МА': { syllable: 'МА', word: 'МАМА', meaning: 'Mother', category: 'family' },
  'НА': { syllable: 'НА', word: 'НАНА', meaning: 'Bread', category: 'food' },
  'ТА': { syllable: 'ТА', word: 'ТАМАҚ', meaning: 'Food', category: 'food' },
  'СУ': { syllable: 'СУ', word: 'СУ', meaning: 'Water', category: 'nature' },
  'КҮ': { syllable: 'КҮ', word: 'КҮН', meaning: 'Sun / Day', category: 'nature' },
  'ЖЕ': { syllable: 'ЖЕ', word: 'ЖЕР', meaning: 'Earth / Land', category: 'nature' },
  'МҰ': { syllable: 'МҰ', word: 'МҰЗТАУ', meaning: 'Glacier', category: 'nature' },
  'КӨ': { syllable: 'КӨ', word: 'КӨКТЕМ', meaning: 'Spring', category: 'nature' },
  'ДӘ': { syllable: 'ДӘ', word: 'ДӘСТҮР', meaning: 'Tradition', category: 'culture' },
  'ТЫ': { syllable: 'ТЫ', word: 'ТЫШҚАН', meaning: 'Mouse', category: 'animals' },
  'ЛА': { syllable: 'ЛА', word: 'ЛАҚ', meaning: 'Baby Goat', category: 'animals' },
  'БО': { syllable: 'БО', word: 'БОТА', meaning: 'Baby Camel', category: 'animals' },
  'ЖЫ': { syllable: 'ЖЫ', word: 'ЖЫЛҚЫ', meaning: 'Horse', category: 'animals' },
  'ҚО': { syllable: 'ҚО', word: 'ҚОЙ', meaning: 'Sheep', category: 'animals' },
  'НӘ': { syllable: 'НӘ', word: 'НӘРЕСТЕ', meaning: 'Baby', category: 'family' },
  'КА': { syllable: 'КА', word: 'КАМБАР', meaning: 'Friend', category: 'family' },
  'ДО': { syllable: 'ДО', word: 'ДОМБЫРА', meaning: 'Dombra', category: 'culture' },
  'ЖҮ': { syllable: 'ЖҮ', word: 'ЖҮРЕК', meaning: 'Heart', category: 'body' },
  'СӘ': { syllable: 'СӘ', word: 'СӘЛЕМ', meaning: 'Hello', category: 'greetings' },
}

// ===== SOUND LOTTO =====
export interface LottoCard {
  id: string
  name: string
  kazakh: string
  onomatopoeia: string
  soundType: string
  color: string
}

export const LOTTO_ROUNDS: LottoCard[][] = [
  [
    { id: 'cow', name: 'Cow', kazakh: 'Сиыр', onomatopoeia: 'Мө-ө-ө', soundType: 'cow', color: '#F59E0B' },
    { id: 'sheep', name: 'Sheep', kazakh: 'Қой', onomatopoeia: 'Мә-ә-ә', soundType: 'sheep', color: '#86EFAC' },
    { id: 'horse', name: 'Horse', kazakh: 'Жылқы', onomatopoeia: 'И-го-го', soundType: 'horse', color: '#FB7185' },
    { id: 'bird', name: 'Bird', kazakh: 'Құс', onomatopoeia: 'Шырр-шырр', soundType: 'bird', color: '#2DD4BF' },
  ],
  [
    { id: 'dombra', name: 'Dombra', kazakh: 'Домбыра', onomatopoeia: 'Тың-тың', soundType: 'dombra', color: '#F59E0B' },
    { id: 'cow2', name: 'Cow', kazakh: 'Сиыр', onomatopoeia: 'Мө-ө-ө', soundType: 'cow', color: '#E9D5FF' },
    { id: 'bird2', name: 'Bird', kazakh: 'Құс', onomatopoeia: 'Шырр-шырр', soundType: 'bird', color: '#86EFAC' },
    { id: 'horse2', name: 'Horse', kazakh: 'Жылқы', onomatopoeia: 'И-го-го', soundType: 'horse', color: '#FB7185' },
  ],
  [
    { id: 'sheep3', name: 'Sheep', kazakh: 'Қой', onomatopoeia: 'Мә-ә-ә', soundType: 'sheep', color: '#2DD4BF' },
    { id: 'dombra3', name: 'Dombra', kazakh: 'Домбыра', onomatopoeia: 'Тың-тың', soundType: 'dombra', color: '#F59E0B' },
    { id: 'horse3', name: 'Horse', kazakh: 'Жылқы', onomatopoeia: 'И-го-го', soundType: 'horse', color: '#FB7185' },
    { id: 'cow3', name: 'Cow', kazakh: 'Сиыр', onomatopoeia: 'Мө-ө-ө', soundType: 'cow', color: '#E9D5FF' },
  ],
]

// ===== INTERACTIVE STORY =====
export interface StoryPage {
  id: number
  text: string
  kazakh: string
  highlightWords: string[]
  bgColor: string
  character: string
  miniGameWord: string
}

export const STORY_PAGES: StoryPage[] = [
  {
    id: 1,
    text: 'Little Bota the camel calf wakes up on the great steppe.',
    kazakh: 'Кішкентай Бота дала кеңістігінде оянды.',
    highlightWords: ['Бота', 'дала', 'оянды'],
    bgColor: '#FEF3C7',
    character: 'bota',
    miniGameWord: 'БОТА',
  },
  {
    id: 2,
    text: 'The sun rises over the mountains, painting the sky golden.',
    kazakh: 'Күн таулардың үстінен шығып, аспанды алтын рең берді.',
    highlightWords: ['Күн', 'тау', 'аспан'],
    bgColor: '#FECACA',
    character: 'sun',
    miniGameWord: 'КҮН',
  },
  {
    id: 3,
    text: 'Bota meets a friendly horse by the cool river.',
    kazakh: 'Бота салқын өзеннің жанында мейірімді жылқыны кездестірді.',
    highlightWords: ['Бота', 'өзен', 'жылқы'],
    bgColor: '#DBEAFE',
    character: 'horse',
    miniGameWord: 'СУ',
  },
  {
    id: 4,
    text: 'They listen to the beautiful sound of a dombra together.',
    kazakh: 'Олар бірге домбыраның әдемі дыбысын тыңдады.',
    highlightWords: ['домбыра', 'дыбыс', 'бірге'],
    bgColor: '#E9D5FF',
    character: 'dombra',
    miniGameWord: 'ДОМБЫРА',
  },
  {
    id: 5,
    text: 'As the stars appear, Bota says "Goodbye!" and goes home to the yurt.',
    kazakh: 'Жұлдыздар шыққанда, Бота "Сау бол!" деп, киіз үйге қайтты.',
    highlightWords: ['жұлдыз', 'Бота', 'киіз үй'],
    bgColor: '#1E3A5F',
    character: 'stars',
    miniGameWord: 'ЖҰЛДЫЗ',
  },
]

// ===== ROADMAP DATA =====
export interface RoadmapNode {
  id: number
  title: string
  kazakh: string
  type: 'lesson' | 'game' | 'story' | 'milestone'
  x: number // percentage
  y: number // percentage
  icon: string
}

export const ROADMAP_NODES: RoadmapNode[] = [
  { id: 1, title: 'First Sounds', kazakh: 'Алғашқы дыбыстар', type: 'lesson', x: 15, y: 85, icon: 'sound' },
  { id: 2, title: 'Meet Bota', kazakh: 'Ботамен таныс', type: 'story', x: 35, y: 75, icon: 'camel' },
  { id: 3, title: 'Animal Voices', kazakh: 'Жануарлар дауысы', type: 'game', x: 55, y: 80, icon: 'ear' },
  { id: 4, title: 'First Syllables', kazakh: 'Алғашқы буындар', type: 'lesson', x: 75, y: 70, icon: 'blocks' },
  { id: 5, title: 'Yurt Village', kazakh: 'Киіз үй ауылы', type: 'milestone', x: 50, y: 55, icon: 'yurt' },
  { id: 6, title: 'Nature Words', kazakh: 'Табиғат сөздері', type: 'lesson', x: 25, y: 45, icon: 'leaf' },
  { id: 7, title: 'Steppe Story', kazakh: 'Дала ертегісі', type: 'story', x: 50, y: 35, icon: 'book' },
  { id: 8, title: 'Family Words', kazakh: 'Отбасы сөздері', type: 'lesson', x: 75, y: 40, icon: 'heart' },
  { id: 9, title: 'Dombra Song', kazakh: 'Домбыра әні', type: 'game', x: 40, y: 20, icon: 'music' },
  { id: 10, title: 'Mountain Peak', kazakh: 'Тау шыңы', type: 'milestone', x: 65, y: 10, icon: 'mountain' },
]

// ===== CATEGORIES FOR VOCABULARY =====
export const CATEGORIES = {
  family: { name: 'Family', kazakh: 'Отбасы', color: '#FB7185' },
  nature: { name: 'Nature', kazakh: 'Табиғат', color: '#2DD4BF' },
  animals: { name: 'Animals', kazakh: 'Жануарлар', color: '#F59E0B' },
  food: { name: 'Food', kazakh: 'Тамақ', color: '#86EFAC' },
  culture: { name: 'Culture', kazakh: 'Мәдениет', color: '#E9D5FF' },
  greetings: { name: 'Greetings', kazakh: 'Сәлемдесу', color: '#2DD4BF' },
  body: { name: 'Body', kazakh: 'Дене', color: '#FB7185' },
} as const
