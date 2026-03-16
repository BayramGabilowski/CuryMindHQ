import { create } from 'zustand'

interface TimerState {
  taskId: string | null
  taskTitle: string
  startedAt: number | null
  elapsed: number        // seconds
  intervalId: ReturnType<typeof setInterval> | null
  start: (taskId: string, title: string) => void
  stop: () => void
  tick: () => void
}

export const useTimerStore = create<TimerState>((set, get) => ({
  taskId: null,
  taskTitle: '',
  startedAt: null,
  elapsed: 0,
  intervalId: null,

  start: (taskId, title) => {
    const existing = get().intervalId
    if (existing) clearInterval(existing)
    const id = setInterval(() => get().tick(), 1000)
    set({ taskId, taskTitle: title, startedAt: Date.now(), elapsed: 0, intervalId: id })
  },

  stop: () => {
    const id = get().intervalId
    if (id) clearInterval(id)
    set({ taskId: null, taskTitle: '', startedAt: null, elapsed: 0, intervalId: null })
  },

  tick: () => {
    const { startedAt } = get()
    if (!startedAt) return
    set({ elapsed: Math.floor((Date.now() - startedAt) / 1000) })
  },
}))
