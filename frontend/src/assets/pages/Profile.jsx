import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Api from '../../services/Api'
import { useUser } from '../../utils/UserContext'

const PERIODS = [
  { value: 'day', label: 'Today' },
  { value: 'week', label: 'This Week' },
  { value: 'month', label: 'This Month' },
]

const formatMinutes = (mins) => {
  const totalMinutes = Number(mins) || 0
  if (totalMinutes === 0) return '0m'

  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60

  return hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`
}

const getPeriodLabel = (period) => PERIODS.find((item) => item.value === period)?.label ?? 'Today'

function StatCard({ label, value, tone }) {
  return (
    <div className='glass-soft rounded-2xl p-5 text-center'>
      <p className='theme-text-muted text-xs uppercase tracking-[0.25em] mb-2'>{label}</p>
      <p className={`text-4xl font-bold ${tone}`}>{value}</p>
    </div>
  )
}

function Profile() {
  const navigate = useNavigate()
  const { user, authChecked } = useUser()
  const [userData, setUserData] = useState(null)
  const [selectedPeriod, setSelectedPeriod] = useState('day')
  const [stats, setStats] = useState({
    completed: 0,
    pending: 0,
    total: 0,
    minutes: 0,
  })
  const [loadingProfile, setLoadingProfile] = useState(true)
  const [loadingStats, setLoadingStats] = useState(true)

  const handleLogout = async () => {
    try {
      await Api.post('/auth/logout')
      window.location.href = '/auth'
    } catch (err) {
      console.log('Logout error:', err)
      window.location.href = '/auth'
    }
  }

  const fetchStats = async (period) => {
    setSelectedPeriod(period)
    setLoadingStats(true)

    try {
      const [taskRes, minutesRes] = await Promise.all([
        Api.get('/stats/total-tasks', { params: { period } }),
        Api.get('/stats/total-minutes', { params: { period } }),
      ])

      const groupedTasks = Array.isArray(taskRes.data?.result) ? taskRes.data.result : []
      const completed = groupedTasks.find((item) => item._id === true)?.count ?? 0
      const pending = groupedTasks.find((item) => item._id === false)?.count ?? 0
      const totalMinutes = minutesRes.data?.result?.[0]?.totalMinutes ?? 0

      setStats({
        completed,
        pending,
        total: completed + pending,
        minutes: totalMinutes,
      })
    } catch (err) {
      console.log('Error fetching profile stats:', err)
      setStats({
        completed: 0,
        pending: 0,
        total: 0,
        minutes: 0,
      })
    } finally {
      setLoadingStats(false)
    }
  }

  useEffect(() => {
    let isMounted = true

    const fetchInitialData = async () => {
      if (!authChecked) return

      if (!user) {
        setLoadingProfile(false)
        setLoadingStats(false)
        navigate('/auth', { replace: true })
        return
      }

      setUserData(user)

      try {
        const [taskRes, minutesRes] = await Promise.all([
          Api.get('/stats/total-tasks', { params: { period: 'day' } }),
          Api.get('/stats/total-minutes', { params: { period: 'day' } }),
        ])

        if (!isMounted) return

        const groupedTasks = Array.isArray(taskRes.data?.result) ? taskRes.data.result : []
        const completed = groupedTasks.find((item) => item._id === true)?.count ?? 0
        const pending = groupedTasks.find((item) => item._id === false)?.count ?? 0
        const totalMinutes = minutesRes.data?.result?.[0]?.totalMinutes ?? 0

        setStats({
          completed,
          pending,
          total: completed + pending,
          minutes: totalMinutes,
        })
      } catch {
        if (isMounted) {
          setStats({
            completed: 0,
            pending: 0,
            total: 0,
            minutes: 0,
          })
        }
      } finally {
        if (isMounted) {
          setLoadingProfile(false)
          setLoadingStats(false)
        }
      }
    }

    fetchInitialData()

    return () => {
      isMounted = false
    }
  }, [authChecked, navigate, user])

  if (loadingProfile) {
    return (
      <main className='theme-text flex flex-1 items-center justify-center'>
        <p className='text-2xl animate-pulse'>Loading profile...</p>
      </main>
    )
  }

  return (
    <main className='theme-text flex-1 px-4 py-6 sm:px-6 sm:py-8'>
      <div className='mx-auto flex max-w-5xl flex-col gap-6 sm:gap-8'>
        <div className='glass-panel flex flex-col items-center gap-5 rounded-3xl p-6 sm:gap-6 sm:p-8 md:flex-row'>
          <div className='flex h-20 w-20 shrink-0 select-none items-center justify-center rounded-full border-2 border-blue-400/50 bg-blue-500/30 text-4xl font-bold text-blue-200 sm:h-24 sm:w-24 sm:text-5xl'>
            {userData?.name?.[0]?.toUpperCase() ?? '?'}
          </div>
          <div className='flex-1 text-center md:text-left'>
            <h1 className='text-3xl font-bold sm:text-4xl'>{userData?.name ?? '—'}</h1>
            <p className='theme-text-muted mt-1 text-base sm:text-lg'>{userData?.email ?? '—'}</p>
            <p className='theme-text-subtle mt-1 text-sm'>
              Member since{' '}
              {userData?.createdAt
                ? new Date(userData.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })
                : '—'}
            </p>
          </div>
          <button
            className='glass-button shrink-0 rounded-xl px-5 py-2.5 font-semibold hover:border-red-300/50 hover:bg-red-500/20 sm:px-6'
            onClick={handleLogout}
          >
            Sign Out
          </button>
        </div>

        <section className='glass-panel rounded-3xl p-5 sm:p-6 lg:p-7'>
          <div className='flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between'>
            <div>
              <h2 className='text-xl font-semibold sm:text-2xl'>Stats</h2>
              <p className='theme-text-subtle mt-1 text-sm'>
                Select a period to load only aggregated totals from the stats routes.
              </p>
            </div>
            <div className='flex flex-wrap gap-2'>
              {PERIODS.map((period) => {
                const active = selectedPeriod === period.value
                return (
                  <button
                    key={period.value}
                    type='button'
                    onClick={() => fetchStats(period.value)}
                    className={`rounded-xl border px-3 py-2 text-sm font-semibold transition sm:px-4 ${
                      active
                        ? 'border-blue-300/60 bg-blue-500/25 text-blue-100'
                        : 'border-white/10 bg-white/5 text-slate-200 hover:border-white/20 hover:bg-white/10'
                    }`}
                  >
                    {period.label}
                  </button>
                )
              })}
            </div>
          </div>

          <div className='mt-6'>
            {loadingStats ? (
              <div className='glass-soft rounded-2xl p-6 text-center theme-text-muted'>
                Loading {getPeriodLabel(selectedPeriod).toLowerCase()} stats...
              </div>
            ) : (
              <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-3'>
                <StatCard label='Completed Tasks' value={stats.completed} tone='text-green-300' />
                <StatCard label='Pending Tasks' value={stats.pending} tone='text-yellow-300' />
                <StatCard label='Minutes Spent' value={formatMinutes(stats.minutes)} tone='text-purple-300' />
              </div>
            )}
          </div>

          <div className='theme-text-subtle mt-5 text-sm'>
            Total tasks in {getPeriodLabel(selectedPeriod).toLowerCase()}: <span className='theme-text'>{stats.total}</span>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Profile
