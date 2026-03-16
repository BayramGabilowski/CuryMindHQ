import { api } from './client'

export interface Task {
  id: string
  title: string
  notes?: string
  priority: 'high' | 'med' | 'low'
  category?: string
  project?: string
  due?: string
  done: boolean
  doneAt?: string
  timeTarget: number
  timeSpent: number
  linkedHabitId?: string | null
  createdAt: string
  updatedAt: string
}

export interface CreateTaskDto {
  title: string
  notes?: string
  priority?: 'high' | 'med' | 'low'
  category?: string
  project?: string
  due?: string
  timeTarget?: number
  linkedHabitId?: string | null
}

export const tasksApi = {
  list: (params?: Record<string, string>) =>
    api.get<Task[]>('/tasks', { params }).then((r) => r.data),

  create: (dto: CreateTaskDto) =>
    api.post<Task>('/tasks', dto).then((r) => r.data),

  update: (id: string, dto: Partial<Task>) =>
    api.patch<Task>(`/tasks/${id}`, dto).then((r) => r.data),

  delete: (id: string) =>
    api.delete(`/tasks/${id}`),

  startTimer: (id: string) =>
    api.post(`/tasks/${id}/timer/start`).then((r) => r.data),

  stopTimer: (id: string) =>
    api.post(`/tasks/${id}/timer/stop`).then((r) => r.data),
}
