import Youtube from 'react-youtube'
import { useState, useEffect, useRef } from 'react'
import playSvg from '../images/play-svgrepo-com (1).svg'
import pauseSvg from '../images/pause-svgrepo-com.svg'
import nextSvg from '../images/next-svgrepo-com.svg'
import prevSvg from '../images/previous-svgrepo-com.svg'

function Music() {
  const videos = [
    {num: 0,videoId: "Zj3a5-0QYas", title: "Lofi Hip Hop", author: "Lofi"},
    {num: 1,videoId: "uRzHHHz4Ypg", title: "Death Note", author: ""},
    {num: 2,videoId: "Ui7Hb4cvamY", title: "Oppenheimer", author: ""}
  ]

  const playerRef = useRef(null);

  const onReady = (event) => {
    playerRef.current = event.target;
  }

  const play = () => {
    playerRef.current?.playVideo();
  }
  const pause = () => {
    playerRef.current?.pauseVideo();
  }

  const loadVideo = (vidId) => {
    playerRef.current?.loadVideoById(vidId);
  }

  const nextTrack = () => {
    const total = videos.length;
    const current = currentVideo.num;
    const next =( current+1) % total;
    setCurrentVideo(videos[next]);
    loadVideo(videos[next].videoId);
  }


  const opts = {
    height: "1",
    width: "1",
    playerVars: {

    },
  }
  const videoRef = useRef(null)
  const [currentVideo, setCurrentVideo] = useState(videos[0]);


  
  return (
    <div className='glass-panel w-fit  flex flex-col justify-center items-center gap-3 m-auto rounded-2xl p-3 '>
      <div className='text-center text-2xl font-bold ' >
          <Youtube videoId= {videos[0].videoId} opts={opts} onReady={onReady}  />
          <h3>{currentVideo.title}</h3>
      </div>
      <div className='flex justify-center gap-8 h-14'>
          <button onClick={play} className='glass-button w-16 rounded-2xl px-4 '>
            <img src={playSvg} />
          </button>
          <button onClick={pause} className='glass-button w-16 rounded-2xl px-4'>
            <img src={pauseSvg} />
          </button>
          <button className='glass-button rounded-2xl w-16 px-4' onClick={nextTrack}>
            <img src={nextSvg} />
          </button>
          <button className='glass-button rounded-2xl w-16 px-4' >
            <img  src={prevSvg} />

          </button>

      </div>

    </div>

  )
}

export default Music