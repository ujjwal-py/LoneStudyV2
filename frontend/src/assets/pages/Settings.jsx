import React from 'react'

const themes = {
  light: ['Snow', 'Warm Paper', 'Morning Sky'],
  dark: ['Midnight', 'Graphite', 'Deep Ocean'],
}

function ThemeCard({ name, mode }) {
  const isDark = mode === 'dark'

  return (
    <article className='glass-panel overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:bg-white/10'>
      <div
        className={`aspect-video border-b-2 border-white/15 p-4 ${
          isDark
            ? 'bg-gradient-to-br from-slate-950 via-slate-800 to-indigo-950'
            : 'bg-gradient-to-br from-white via-slate-100 to-sky-100'
        }`}
      >
        <div className={`h-3 w-2/3 rounded-full ${isDark ? 'bg-white/20' : 'bg-slate-300'}`} />
        <div className={`mt-3 h-14 rounded-lg ${isDark ? 'bg-white/10' : 'bg-white/80'}`} />
      </div>
      <div className='px-4 py-3'>
        <h3 className='text-lg font-semibold text-white'>{name}</h3>
        <p className='text-sm text-gray-300'>{isDark ? 'Dark theme' : 'Light theme'}</p>
      </div>
    </article>
  )
}

function Settings() {
  return (
    <main className='flex-1 px-6 py-8 text-white sm:px-10'>
      <div className='mx-auto max-w-7xl'>
        <header className='mb-8'>
          <p className='mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300'>Personalisation</p>
          <h1 className='text-4xl font-bold sm:text-5xl'>Website themes</h1>
          <p className='mt-3 max-w-2xl text-lg text-gray-300'>Choose the visual style you want to use while studying.</p>
        </header>

        {Object.entries(themes).map(([mode, items]) => (
          <section className='mb-10' key={mode}>
            <h2 className='mb-4 text-2xl font-semibold capitalize'>{mode} themes</h2>
            <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
              {items.map((name) => <ThemeCard key={name} name={name} mode={mode} />)}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}

export default Settings
