import { useLocation } from 'react-router-dom'

const TITLES: Record<string, string> = {
  '/app': 'Dashboard',
  '/app/tasks': 'Tasks',
  '/app/habits': 'Habit Tracker',
  '/app/calendar': 'Calendar',
  '/app/jobs': 'Job Tracker',
  '/app/analytics': 'Analytics',
}

export default function Topbar() {
  const { pathname } = useLocation()
  const title = TITLES[pathname] ?? 'FlowState'

  return (
    <header className="h-13 flex items-center px-6 border-b border-[var(--border)] gap-3 flex-shrink-0" style={{ height: 52 }}>
      <h1 className="font-display text-[17px] font-bold tracking-tight flex-1">{title}</h1>
    </header>
  )
}
