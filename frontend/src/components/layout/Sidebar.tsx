import { NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { useEffect, useState } from 'react'

const NAV = [
  { section: 'Overview', items: [
    { to: '/app',          icon: '◈', label: 'Dashboard' },
    { to: '/app/analytics',icon: '◎', label: 'Analytics' },
  ]},
  { section: 'Workspace', items: [
    { to: '/app/tasks',    icon: '◻', label: 'Tasks' },
    { to: '/app/calendar', icon: '◷', label: 'Calendar' },
    { to: '/app/jobs',     icon: '💼', label: 'Job Tracker' },
  ]},
  { section: 'Growth', items: [
    { to: '/app/habits',   icon: '◑', label: 'Habits' },
  ]},
]

function Clock() {
  const [time, setTime] = useState(new Date())
  useEffect(() => { const i = setInterval(() => setTime(new Date()), 1000); return () => clearInterval(i) }, [])
  const pad = (n: number) => String(n).padStart(2, '0')
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  return (
    <div className="px-4 py-3 border-b border-[var(--border)]">
      <div className="font-mono text-2xl font-medium tracking-tight leading-none">
        {pad(time.getHours())}:{pad(time.getMinutes())}:{pad(time.getSeconds())}
      </div>
      <div className="text-xs text-[var(--text3)] mt-1">
        {days[time.getDay()]}, {time.getDate()} {months[time.getMonth()]}
      </div>
    </div>
  )
}

export default function Sidebar() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate('/') }

  return (
    <aside className="w-60 flex-shrink-0 flex flex-col bg-[var(--surface)] border-r border-[var(--border)] overflow-y-auto">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-[var(--border)]">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent)] to-purple-400 flex items-center justify-center text-sm flex-shrink-0">⚡</div>
        <div>
          <div className="font-display font-bold text-base tracking-tight">FlowState</div>
          <div className="text-[9px] text-[var(--text3)] font-mono tracking-wide">personal · pro</div>
        </div>
      </div>

      <Clock />

      {/* Nav */}
      {NAV.map((group) => (
        <div key={group.section} className="px-2.5 pt-3 pb-1">
          <div className="text-[9px] font-mono tracking-widest text-[var(--text3)] uppercase px-2 mb-1">{group.section}</div>
          {group.items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/app'}
              className={({ isActive }) =>
                `flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-sm transition-all relative
                ${isActive
                  ? 'bg-[var(--accentg)] text-purple-300 font-medium before:absolute before:left-0 before:top-[20%] before:h-[60%] before:w-[3px] before:bg-[var(--accent)] before:rounded-r'
                  : 'text-[var(--text2)] hover:bg-[var(--surface2)] hover:text-[var(--text)]'}`
              }
            >
              <span className="text-sm w-4 text-center">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>
      ))}

      {/* User */}
      <div className="mt-auto p-2.5 border-t border-[var(--border)]">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2.5 w-full px-2.5 py-2 rounded-lg hover:bg-[var(--surface2)] transition-colors text-left"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[var(--accent)] to-[var(--green)] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
            {user?.name?.[0] ?? 'U'}
          </div>
          <div>
            <div className="text-sm font-medium">{user?.name ?? 'User'}</div>
            <div className="text-[10px] text-[var(--text3)]">{user?.plan ?? 'free'} plan</div>
          </div>
        </button>
      </div>
    </aside>
  )
}
