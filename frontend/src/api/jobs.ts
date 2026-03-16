import { api } from './client'

export interface Job {
  id: string
  company: string
  logo?: string
  role: string
  status: 'wishlist' | 'applied' | 'interview' | 'offer' | 'rejected'
  location?: string
  salaryMin?: number
  salaryMax?: number
  currency: string
  appliedAt?: string
  url?: string
  notes?: string
  source?: string
  createdAt: string
}

export const jobsApi = {
  list: () =>
    api.get<Job[]>('/jobs').then((r) => r.data),

  create: (dto: Partial<Job>) =>
    api.post<Job>('/jobs', dto).then((r) => r.data),

  parseUrl: (url: string) =>
    api.post<Partial<Job>>('/jobs/parse-url', { url }).then((r) => r.data),

  update: (id: string, dto: Partial<Job>) =>
    api.patch<Job>(`/jobs/${id}`, dto).then((r) => r.data),

  delete: (id: string) =>
    api.delete(`/jobs/${id}`),
}
