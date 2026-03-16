import { useTimerStore } from '@/store/timerStore'
import { useTasksStore } from '@/store/tasksStore'

function pad(n: number) { return String(n).padStart(2, '0') }

export default function TimerBanner() {
  const { taskId, taskTitle, elapsed } = useTimerStore()
  const stopTimer = useTasksStore((s) => s.stopTimer)

  if (!taskId) return null

  const h = Math.floor(elapsed / 3600)
  const m = Math.floor((elapsed % 3600) / 60)
  const s = elapsed % 60
  const display = h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`

  return (
    <div
      className="mx-6 mt-3 flex items-center gap-3 px-4 py-2.5 rounded-xl border"
      style={{
        background: 'linear-gradient(90deg,rgba(124,106,247,.12),rgba(62,207,142,.08))',
        borderColor: 'rgba(124,106,247,.4)',
        animation: 'timerPulse 2s ease-in-out infinite',
      }}
    >
      <span className="w-2 h-2 rounded-full bg-[var(--green)] animate-pulse" />
      <span className="flex-1 text-sm font-medium">⏱ {taskTitle}</span>
      <span className="font-mono text-base font-semibold text-[var(--green)] min-w-[52px]">{display}</span>
      <button
        onClick={stopTimer}
        className="px-3 py-1 rounded-lg text-xs font-semibold text-[var(--red)] border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 transition-colors"
      >
        ■ Stop
      </button>
    </div>
  )
}
