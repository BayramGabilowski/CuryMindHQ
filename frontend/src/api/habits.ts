import { api } from './client'

export interface Habit {
  id: string
  name: string
  emoji: string
  target?: string
  category: string
  color: string
  freq: string
  activeDays: number[]
  streak: number
  createdAt: string
  todayDone?: boolean
}

export interface HabitLog {
  date: string
  done: boolean
}

export const habitsApi = {
  list: () =>
    api.get<Habit[]>('/habits').then((r) => r.data),

  create: (dto: Omit<Habit, 'id' | 'streak' | 'createdAt'>) =>
    api.post<Habit>('/habits', dto).then((r) => r.data),

  update: (id: string, dto: Partial<Habit>) =>
    api.patch<Habit>(`/habits/${id}`, dto).then((r) => r.data),

  delete: (id: string) =>
    api.delete(`/habits/${id}`),

  log: (id: string, date: string, done: boolean) =>
    api.post(`/habits/${id}/log`, { date, done }).then((r) => r.data),

  history: (id: string, month: string) =>
    api.get<HabitLog[]>(`/habits/${id}/history`, { params: { month } }).then((r) => r.data),
}
