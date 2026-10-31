import Youtube from 'react-youtube'
import { useState, useRef } from 'react'
import playSvg from '../assets/images/play-svgrepo-com (1).svg'
import pauseSvg from '../assets/images/pause-svgrepo-com.svg'
import nextSvg from '../assets/images/next-svgrepo-com.svg'
import prevSvg from '../assets/images/previous-svgrepo-com.svg'

function Music() {
  const [isOpen, setIsOpen] = useState(false)
  const videos = [
    { num: 0, videoId: "Zj3a5-0QYas", title: "Lofi Hip Hop", author: "Lofi" },
    { num: 1, videoId: "uRzHHHz4Ypg", title: "Death Note", author: "" },
    { num: 2, videoId: "Ui7Hb4cvamY", title: "Oppenheimer", author: "" }
  ]

  const playerRef = useRef(null)
  const [currentVideo, setCurrentVideo] = useState(videos[0])

  const onReady = (event) => {
    playerRef.current = event.target
  }

  const play = () => {
    playerRef.current?.playVideo()
  }
  
  const pause = () => {
    playerRef.current?.pauseVideo()
  }

  const loadVideo = (vidId) => {
    playerRef.current?.loadVideoById(vidId)
  }

  const nextTrack = () => {
    const total = videos.length
    const current = currentVideo.num
    const next = (current + 1) % total
    setCurrentVideo(videos[next])
    loadVideo(videos[next].videoId)
  }

  const prevTrack = () => {
    const total = videos.length
    const current = currentVideo.num
    const prev = (current - 1 + total) % total
    setCurrentVideo(videos[prev])
    loadVideo(videos[prev].videoId)
  }

  const opts = {
    height: "1",
    width: "1",
    playerVars: {},
  }

  return (
    <div className='relative flex flex-col items-end'>
      {/* ── Circular Button ── */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className='glass-button flex h-14 w-14 items-center justify-center rounded-full text-2xl shadow-lg transition-transform hover:scale-105 active:scale-95 z-50'
        title='Toggle Music Player'
      >
        🎵
      </button>

      {/* ── Hidden Youtube Player (must always remain mounted to keep playing) ── */}
      <div className='hidden'>
        <Youtube videoId={videos[0].videoId} opts={opts} onReady={onReady} />
      </div>

      {/* ── Collapsible Dialog ── */}
      <div 
        className={`absolute right-0 top-16 transition-all duration-300 origin-top-right ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <div className='glass-panel flex flex-col justify-center items-center gap-4 rounded-2xl p-5 shadow-2xl w-72'>
          <div className='flex w-full items-center justify-between'>
            <h3 className='text-lg font-bold theme-text truncate'>{currentVideo.title}</h3>
            <button 
              onClick={() => setIsOpen(false)}
              className='text-slate-400 hover:text-white transition'
            >
              ✕
            </button>
          </div>
          
          <div className='flex justify-center gap-4 h-12 w-full'>
            <button className='glass-button flex-1 flex items-center justify-center rounded-xl px-2' onClick={prevTrack}>
              <img src={prevSvg} alt="Prev" className="h-6" />
            </button>
            <button onClick={play} className='glass-button flex-1 flex items-center justify-center rounded-xl px-2'>
              <img src={playSvg} alt="Play" className="h-6" />
            </button>
            <button onClick={pause} className='glass-button flex-1 flex items-center justify-center rounded-xl px-2'>
              <img src={pauseSvg} alt="Pause" className="h-6" />
            </button>
            <button className='glass-button flex-1 flex items-center justify-center rounded-xl px-2' onClick={nextTrack}>
              <img src={nextSvg} alt="Next" className="h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Music