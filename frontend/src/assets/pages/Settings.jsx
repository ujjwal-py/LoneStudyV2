import React from 'react'

function BackgroundCard({ background, active, onSelect }) {
  const isActive = active === background.id

  return (
    <button
      type='button'
      onClick={() => onSelect(background.id)}
      className={`glass-panel overflow-hidden rounded-2xl text-left transition duration-200 hover:-translate-y-1 hover:bg-white/10 ${
        isActive ? 'ring-2 ring-blue-400 shadow-lg shadow-blue-500/20' : 'ring-1 ring-white/10'
      }`}
    >
      <div className='relative aspect-video overflow-hidden border-b border-white/10'>
        <img
          src={background.src}
          alt={background.name}
          className='h-full w-full object-cover'
        />
        <div className={`absolute inset-0 transition ${isActive ? 'bg-blue-500/15' : 'bg-black/10'}`} />
      </div>
      <div className='px-4 py-3'>
        <h3 className='theme-text text-lg font-semibold'>{background.name}</h3>
        <p className='theme-text-muted text-sm'>
          {isActive ? 'Currently selected' : 'Click to apply'} · {background.theme} mode
        </p>
      </div>
    </button>
  )
}

function Settings({ backgrounds = [], activeBackground, onSelectBackground }) {
  return (
    <main className='theme-text flex-1 px-6 py-8 sm:px-10'>
      <div className='mx-auto max-w-7xl'>
        <header className='mb-8'>
          <h1 className='text-4xl font-bold sm:text-5xl'>Backgrounds</h1>
          <p className='theme-text-muted mt-3 max-w-2xl text-lg'>
            Pick a background image and the app will update immediately.
          </p>
        </header>

        <section>
          <div className='mb-4 flex items-center justify-between gap-4'>
            <h2 className='text-2xl font-semibold'>Available images</h2>
            <p className='theme-text-muted text-sm'>
              {backgrounds.length} options
            </p>
          </div>
          <div className='grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3'>
            {backgrounds.map((background) => (
              <BackgroundCard
                key={background.id}
                background={background}
                active={activeBackground}
                onSelect={onSelectBackground}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Settings
