import { create } from 'zustand'

type ScoreState = {
    score: number
    increaseScore: () => void
}

export const useScore = create<ScoreState>((set) => ({
  score: 0,
  increaseScore: () => set((state: { score: number }) => ({ score: state.score + 1 })),
}))
