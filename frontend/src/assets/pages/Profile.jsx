import React, { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Api from '../../services/Api'

// ── helpers ──────────────────────────────────────────────────────────────────
const startOf = (unit) => {
  const d = new Date()
  if (unit === 'day') { d.setHours(0, 0, 0, 0) }
  else if (unit === 'week') { d.setDate(d.getDate() - d.getDay()); d.setHours(0, 0, 0, 0) }
  else if (unit === 'month') { d.setDate(1); d.setHours(0, 0, 0, 0) }
  return d
}

const fmtTime = (mins) => {
  if (mins === 0) return '0m'
  const h = Math.floor(mins / 60)
  const m = mins % 60
  return h > 0 ? `${h}h ${m}m` : `${m}m`
}

  const handleLogout = async () => {
    try {
      await Api.post('/auth/logout')
      window.location.href = '/auth'
    } catch (err) {
      console.log('Logout error:', err)
      window.location.href = '/auth'
    }
  }

// ── stat period section ───────────────────────────────────────────────────────
function PeriodCard({ label, tasks }) {
  const completed = tasks.filter(t => t.completed)
  const totalMinutes = tasks.reduce((s, t) => s + (t.minutes || 0), 0)
  const totalCycles  = tasks.reduce((s, t) => s + (t.cycles_done || 0), 0)

  return (
    <div className='glass-panel rounded-2xl p-6 flex flex-col gap-4'>
      <h3 className='text-xl font-bold border-b border-white/10 pb-2'>{label}</h3>
      <div className='grid grid-cols-3 gap-3'>
        <div className='glass-soft rounded-xl p-3 text-center'>
          <p className='theme-text-muted text-xs uppercase tracking-wide mb-1'>Tasks Done</p>
          <p className='text-3xl font-bold text-yellow-300'>{completed.length}</p>
        </div>
        <div className='glass-soft rounded-xl p-3 text-center'>
          <p className='theme-text-muted text-xs uppercase tracking-wide mb-1'>Focus Time</p>
          <p className='text-3xl font-bold text-purple-300'>{fmtTime(totalMinutes)}</p>
        </div>
        <div className='glass-soft rounded-xl p-3 text-center'>
          <p className='theme-text-muted text-xs uppercase tracking-wide mb-1'>Cycles</p>
          <p className='text-3xl font-bold text-red-300'>{totalCycles}</p>
        </div>
      </div>
    </div>
  )
}

// ── main component ────────────────────────────────────────────────────────────
function Profile() {
  const navigate = useNavigate()
  const [userData, setUserData] = useState(null)
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [meRes, tasksRes] = await Promise.all([
          Api.get('/auth/me'),
          Api.get('/stats/tasks'),
        ])
        setUserData(meRes.data)
        setTasks(Array.isArray(tasksRes.data) ? tasksRes.data : [])
      } catch {
        navigate('/auth', { replace: true })
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [navigate])

  // filter tasks whose updatedAt falls within a time window
  const inPeriod = (task, unit) => new Date(task.updatedAt) >= startOf(unit)

  const todayTasks  = tasks.filter(t => inPeriod(t, 'day'))
  const weekTasks   = tasks.filter(t => inPeriod(t, 'week'))
  const monthTasks  = tasks.filter(t => inPeriod(t, 'month'))

  if (loading) {
    return (
      <main className='theme-text flex flex-1 items-center justify-center'>
        <p className='text-2xl animate-pulse'>Loading profile…</p>
      </main>
    )
  }

  return (
    <main className='theme-text flex-1 px-6 py-8 sm:px-10'>
      <div className='mx-auto max-w-4xl flex flex-col gap-8'>

        {/* ── User Card ── */}
        <div className='glass-panel rounded-3xl p-8 flex flex-col sm:flex-row items-center gap-6'>
          <div className='flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-blue-500/30 border-2 border-blue-400/50 text-5xl font-bold text-blue-200 select-none'>
            {userData?.name?.[0]?.toUpperCase() ?? '?'}
          </div>
          <div className='text-center sm:text-left flex-1'>
            <h1 className='text-4xl font-bold'>{userData?.name ?? '—'}</h1>
            <p className='theme-text-muted mt-1 text-lg'>{userData?.email ?? '—'}</p>
            <p className='theme-text-subtle mt-1 text-sm'>
              Member since{' '}
              {userData?.createdAt
                ? new Date(userData.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric', month: 'long', day: 'numeric',
                  })
                : '—'}
            </p>
          </div>
          <button
            className='glass-button shrink-0 rounded-xl px-6 py-2.5 font-semibold hover:border-red-300/50 hover:bg-red-500/20'
            onClick={handleLogout}
          >
            Sign Out
          </button>
        </div>

        {/* ── Stats by Period ── */}
        <section className='flex flex-col gap-4'>
          <h2 className='text-2xl font-semibold'>Your Stats</h2>
          <PeriodCard label='📅 Today'      tasks={todayTasks}  />
          <PeriodCard label='📆 This Week'  tasks={weekTasks}   />
          <PeriodCard label='🗓️ This Month'  tasks={monthTasks}  />
        </section>

        {/* ── All Tasks ── */}
        <section>
          <h2 className='mb-4 text-2xl font-semibold'>
            All Tasks
            <span className='theme-text-muted ml-2 text-base font-normal'>
              ({tasks.filter(t => t.completed).length}/{tasks.length} done)
            </span>
          </h2>

          {tasks.length === 0 ? (
            <div className='glass-panel rounded-2xl p-8 text-center theme-text-muted'>
              No tasks yet.{' '}
              <Link to='/todo' className='text-blue-400 hover:underline'>Create one →</Link>
            </div>
          ) : (
            <div className='flex flex-col gap-3'>
              {tasks.map(task => (
                <div
                  key={task._id}
                  className={`glass-panel flex items-center justify-between gap-4 rounded-2xl px-5 py-4 transition ${
                    task.completed ? 'opacity-55' : ''
                  }`}
                >
                  <div className='flex items-center gap-3'>
                    <span className={`text-xl ${task.completed ? 'text-green-400' : 'text-slate-400'}`}>
                      {task.completed ? '✓' : '○'}
                    </span>
                    <span className={`font-semibold ${task.completed ? 'line-through theme-text-subtle' : 'theme-text'}`}>
                      {task.title}
                    </span>
                  </div>
                  <div className='flex items-center gap-6 text-sm'>
                    <span className='text-yellow-300 font-bold'>{task.cycles_done}/{task.cycles} cycles</span>
                    <span className='text-purple-300 font-bold'>{fmtTime(task.minutes || 0)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>
    </main>
  )
}

export default Profile
