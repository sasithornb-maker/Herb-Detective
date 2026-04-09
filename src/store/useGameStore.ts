import { create } from 'zustand';
import { Herb } from '../types';
import { HERB_DATA } from '../data/herbs';

interface GameState {
  currentStep: 'START' | 'PLAYING' | 'SUMMARY';
  questions: Herb[];
  currentIndex: number;
  score: number;
  hintsUsed: number; // 1, 2, 3
  isCorrect: boolean | null;
  
  // Actions
  startGame: () => void;
  nextQuestion: () => void;
  useHint: () => void;
  submitAnswer: (name: string, property: string, part: string) => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>((set, get) => ({
  currentStep: 'START',
  questions: [],
  currentIndex: 0,
  score: 0,
  hintsUsed: 1, // เริ่มต้นที่ Level 1 (ฟรี)
  isCorrect: null,

  startGame: () => {
    // สุ่มลำดับโจทย์ใหม่ทุกครั้งที่เริ่มเกม
    const shuffled = [...HERB_DATA].sort(() => Math.random() - 0.5);
    set({
      questions: shuffled,
      currentStep: 'PLAYING',
      currentIndex: 0,
      score: 0,
      hintsUsed: 1,
      isCorrect: null,
    });
  },

  useHint: () => {
    const currentHints = get().hintsUsed;
    if (currentHints < 3) {
      set({ hintsUsed: currentHints + 1 });
    }
  },

  submitAnswer: (name, property, part) => {
    const currentHerb = get().questions[get().currentIndex];
    if (!currentHerb) return;

    const isCorrectName = name.trim() === currentHerb.name;
    const isCorrectProp = property === currentHerb.properties;
    const isCorrectPart = part === currentHerb.partUsed;

    if (isCorrectName && isCorrectProp && isCorrectPart) {
      // คำนวณคะแนน: เต็ม 100, หักตาม Hint (Level 2 หัก 20, Level 3 หัก 50)
      let pointsEarned = 100;
      if (get().hintsUsed === 2) pointsEarned = 80;
      if (get().hintsUsed === 3) pointsEarned = 50;

      set((state) => ({
        score: state.score + pointsEarned,
        isCorrect: true
      }));
    } else {
      set({ isCorrect: false });
    }
  },

  nextQuestion: () => {
    const nextIndex = get().currentIndex + 1;
    if (nextIndex < get().questions.length) {
      set({
        currentIndex: nextIndex,
        hintsUsed: 1,
        isCorrect: null
      });
    } else {
      set({ currentStep: 'SUMMARY' });
    }
  },

  resetGame: () => {
    set({ currentStep: 'START' });
  }
}));
