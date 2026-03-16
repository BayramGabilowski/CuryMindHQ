import { create } from 'zustand'
import { habitsApi, Habit } from '@/api/habits'

interface HabitsState {
  habits: Habit[]
  loading: boolean
  tab: 'today' | 'all'
  fetch: () => Promise<void>
  create: (dto: Omit<Habit, 'id' | 'streak' | 'createdAt'>) => Promise<void>
  update: (id: string, dto: Partial<Habit>) => Promise<void>
  remove: (id: string) => Promise<void>
  logToday: (id: string, done: boolean) => Promise<void>
  setTab: (t: 'today' | 'all') => void
}

const TODAY = new Date().toISOString().split('T')[0]

export const useHabitsStore = create<HabitsState>((set, get) => ({
  habits: [],
  loading: false,
  tab: 'today',

  fetch: async () => {
    set({ loading: true })
    try {
      const habits = await habitsApi.list()
      set({ habits })
    } finally {
      set({ loading: false })
    }
  },

  create: async (dto) => {
    const habit = await habitsApi.create(dto)
    set((s) => ({ habits: [...s.habits, habit] }))
  },

  update: async (id, dto) => {
    const updated = await habitsApi.update(id, dto)
    set((s) => ({ habits: s.habits.map((h) => (h.id === id ? updated : h)) }))
  },

  remove: async (id) => {
    await habitsApi.delete(id)
    set((s) => ({ habits: s.habits.filter((h) => h.id !== id) }))
  },

  logToday: async (id, done) => {
    await habitsApi.log(id, TODAY, done)
    set((s) => ({
      habits: s.habits.map((h) =>
        h.id === id
          ? { ...h, todayDone: done, streak: done ? h.streak + 1 : Math.max(0, h.streak - 1) }
          : h
      ),
    }))
  },

  setTab: (tab) => set({ tab }),
}))
