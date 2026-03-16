import { create } from 'zustand'
import { tasksApi, Task, CreateTaskDto } from '@/api/tasks'

interface TasksState {
  tasks: Task[]
  loading: boolean
  view: 'table' | 'board' | 'list' | 'chart'
  filter: string
  activeTimerId: string | null
  timerStartedAt: number | null
  fetch: () => Promise<void>
  create: (dto: CreateTaskDto) => Promise<void>
  update: (id: string, dto: Partial<Task>) => Promise<void>
  remove: (id: string) => Promise<void>
  toggleDone: (id: string) => Promise<void>
  startTimer: (id: string) => Promise<void>
  stopTimer: () => Promise<void>
  setView: (v: TasksState['view']) => void
  setFilter: (f: string) => void
}

export const useTasksStore = create<TasksState>((set, get) => ({
  tasks: [],
  loading: false,
  view: 'table',
  filter: 'all',
  activeTimerId: null,
  timerStartedAt: null,

  fetch: async () => {
    set({ loading: true })
    try {
      const tasks = await tasksApi.list()
      set({ tasks })
    } finally {
      set({ loading: false })
    }
  },

  create: async (dto) => {
    const task = await tasksApi.create(dto)
    set((s) => ({ tasks: [task, ...s.tasks] }))
  },

  update: async (id, dto) => {
    const updated = await tasksApi.update(id, dto)
    set((s) => ({ tasks: s.tasks.map((t) => (t.id === id ? updated : t)) }))
  },

  remove: async (id) => {
    await tasksApi.delete(id)
    set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) }))
  },

  toggleDone: async (id) => {
    const task = get().tasks.find((t) => t.id === id)
    if (!task) return
    await get().update(id, { done: !task.done })
  },

  startTimer: async (id) => {
    const { activeTimerId, stopTimer } = get()
    if (activeTimerId) await stopTimer()
    await tasksApi.startTimer(id)
    set({ activeTimerId: id, timerStartedAt: Date.now() })
  },

  stopTimer: async () => {
    const { activeTimerId } = get()
    if (!activeTimerId) return
    const data = await tasksApi.stopTimer(activeTimerId)
    set((s) => ({
      tasks: s.tasks.map((t) =>
        t.id === activeTimerId ? { ...t, timeSpent: data.timeSpent } : t
      ),
      activeTimerId: null,
      timerStartedAt: null,
    }))
  },

  setView: (view) => set({ view }),
  setFilter: (filter) => set({ filter }),
}))
