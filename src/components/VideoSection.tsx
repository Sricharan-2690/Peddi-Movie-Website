'use client'
import { useEffect, useRef, useState } from 'react'

export default function VideoSection() {
  const [isMuted, setIsMuted] = useState(true)
  const [player, setPlayer] = useState<any>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const win = window as any
    // Load YouTube API script
    if (!win.YT) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      const firstScriptTag = document.getElementsByTagName('script')[0]
      if (firstScriptTag && firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag)
      } else {
        document.head.appendChild(tag)
      }
    }

    // Attach to global callback
    const initPlayer = () => {
      if (win.YT && win.YT.Player && !player) {
        const newPlayer = new win.YT.Player('peddi-yt-player', {
          videoId: '2y_DH5gIrCU',
          playerVars: { 
            autoplay: 1, 
            mute: 1, 
            loop: 1, 
            playlist: '2y_DH5gIrCU', 
            controls: 0, 
            modestbranding: 1, 
            rel: 0,
            showinfo: 0,
            iv_load_policy: 3
          },
          events: {
            onReady: (e: any) => {
              e.target.playVideo()
              setPlayer(e.target)
            },
            onStateChange: (e: any) => {
              // Ensure video keeps looping
              if (e.data === win.YT.PlayerState.ENDED) {
                e.target.playVideo()
              }
            }
          }
        })
      }
    }

    if (win.YT && win.YT.Player) {
      initPlayer()
    } else {
      win.onYouTubeIframeAPIReady = initPlayer
    }
  }, [])

  useEffect(() => {
    const handleGlobalPlay = (e: any) => {
      if (e.detail?.source !== 'youtube' && !isMuted) {
        if (player) {
          player.mute()
          setIsMuted(true)
        }
      }
    }
    window.addEventListener('globalAudioPlay', handleGlobalPlay)
    return () => window.removeEventListener('globalAudioPlay', handleGlobalPlay)
  }, [isMuted, player])

  const handleToggleMute = () => {
    if (!player) return
    
    if (isMuted) {
      window.dispatchEvent(new CustomEvent('globalAudioPlay', { detail: { source: 'youtube' } }))
      player.unMute()
      player.setVolume(100)
    } else {
      player.mute()
    }
    
    setIsMuted(!isMuted)
  }

  return (
    <section id="trailer" className="relative w-full min-h-screen bg-[var(--color-black)] flex flex-col items-center justify-center py-20 overflow-hidden z-10">
      
      <div className="text-center mb-12 relative z-10">
        <p className="font-rajdhani text-[12px] text-[var(--color-gold)] tracking-[6px] mb-4 uppercase">OFFICIAL TEASER</p>
        <h2 className="font-cinzel text-4xl md:text-5xl text-[var(--color-cream)] drop-shadow-lg">A Glimpse of the Legend</h2>
      </div>

      <div className="relative w-[90vw] md:w-[80vw] max-w-6xl aspect-video rounded-xl overflow-hidden border border-[rgba(200,150,12,0.3)] shadow-[0_0_50px_rgba(0,0,0,0.8)] group">
        
        {/* Interactive Overlay to capture clicks and prevent YT pausing */}
        <div 
          className="absolute inset-0 z-20 cursor-pointer flex items-center justify-center bg-black/20 group-hover:bg-black/10 transition-colors"
          onClick={handleToggleMute}
        >
          {isMuted && (
            <button className="flex flex-col items-center gap-3 text-white opacity-80 hover:opacity-100 hover:scale-110 transition-all duration-300">
              <div className="w-16 h-16 rounded-full border-2 border-white flex items-center justify-center bg-black/40 backdrop-blur-sm shadow-[0_0_20px_rgba(200,150,12,0.3)]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                  <line x1="23" y1="9" x2="17" y2="15"></line>
                  <line x1="17" y1="9" x2="23" y2="15"></line>
                </svg>
              </div>
              <span className="font-rajdhani text-[13px] tracking-[4px] drop-shadow-md">CLICK TO UNMUTE</span>
            </button>
          )}
        </div>

        {/* The YouTube Iframe Container */}
        <div className="absolute inset-0 w-full h-full transform scale-105 select-none pointer-events-none -z-10">
           {/* scale-105 crops out the unwanted black bars/branding edges of YT iframes */}
           <div id="peddi-yt-player" className="w-full h-full" />
        </div>
      </div>
      
      {/* Decorative Gradients */}
      <div className="absolute top-0 w-full h-[20vh] bg-gradient-to-b from-[var(--color-black3)] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 w-full h-[20vh] bg-gradient-to-t from-[var(--color-black2)] to-transparent pointer-events-none" />

    </section>
  )
}
