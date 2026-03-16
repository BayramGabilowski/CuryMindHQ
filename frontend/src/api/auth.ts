import { api } from './client'

export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: { id: string; name: string; email: string; plan: string }
}

export const authApi = {
  register: (name: string, email: string, password: string) =>
    api.post<AuthResponse>('/auth/register', { name, email, password }).then((r) => r.data),

  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }).then((r) => r.data),

  refresh: (refreshToken: string) =>
    api.post<{ accessToken: string }>('/auth/refresh', { refreshToken }).then((r) => r.data),

  logout: () =>
    api.delete('/auth/logout'),
}
