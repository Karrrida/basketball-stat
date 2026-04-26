import { create } from 'zustand'

export type GameEvent = {
  id: string
  team: 'A' | 'B'
  shootType: 'free' | '2pt' | '3pt'
  points: number
  createdAt: number
}

type ScoreState = {
  events: GameEvent[]

  addEvent: (event: Omit<GameEvent, 'id' | 'createdAt'>) => void
  undo: () => void
}

export const useScore = create<ScoreState>((set) => ({
  events: [],

  addEvent: (event) =>
    set((state) => ({
      events: [
        ...state.events,
        {
          ...event,
          id: crypto.randomUUID(),
          createdAt: Date.now(),
        },
      ],
    })),

  undo: () =>
    set((state) => ({
      events: state.events.slice(0, -1),
    })),
}))
