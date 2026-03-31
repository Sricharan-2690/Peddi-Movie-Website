'use client'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

const songsData = [
  { id: 1, title: 'CHIKIRI CHIKIRI', artist: 'Mohit Chauhan · 300M+ Views', bg: 'bg-[radial-gradient(circle_at_center,var(--color-ember-dim),var(--color-black))]', audioUrl: '/audios/Chikiri Chikiri.mp3' },
  { id: 2, title: 'RAI RAI RAA RAA', artist: 'A.R. Rahman · 46M Views', bg: 'bg-[radial-gradient(circle_at_center,var(--color-gold-dim),var(--color-black))]', audioUrl: '/audios/Rai Rai Raa Raa.mp3' },
  { id: 3, title: 'PEDDI THEME (BGM)', artist: 'A.R. Rahman — Background Score', bg: 'bg-[radial-gradient(circle_at_center,#1a0a00,var(--color-black))]', audioUrl: null },
  { id: 4, title: 'FULL ALBUM', artist: 'A.R. Rahman · Coming April 30', bg: 'bg-[radial-gradient(circle_at_center,#0a0010,var(--color-black))]', audioUrl: null },
]

export default function Songs() {
  const containerRef = useRef<HTMLElement>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(1)
  const [playingId, setPlayingId] = useState<number | null>(null)

  const togglePlay = (song: any) => {
    if (!song.audioUrl) return
    if (playingId === song.id) {
      audioRef.current?.pause()
      setPlayingId(null)
    } else {
      window.dispatchEvent(new CustomEvent('globalAudioPlay', { detail: { source: 'music' } }))
      if (audioRef.current) audioRef.current.pause()
      audioRef.current = new Audio(encodeURI(song.audioUrl))
      audioRef.current.play().catch(console.warn)
      setPlayingId(song.id)
      audioRef.current.onended = () => setPlayingId(null)
    }
  }

  useEffect(() => {
    const handleGlobalPlay = (e: any) => {
      if (e.detail?.source !== 'music' && playingId !== null) {
        if (audioRef.current) {
          audioRef.current.pause()
          setPlayingId(null)
        }
      }
    }
    window.addEventListener('globalAudioPlay', handleGlobalPlay)
    return () => window.removeEventListener('globalAudioPlay', handleGlobalPlay)
  }, [playingId])

  useEffect(() => {
    const cards = gsap.utils.toArray('.song-card')
    gsap.fromTo(cards, 
      { y: 100, opacity: 0, rotateY: 30 },
      { y: 0, opacity: 1, rotateY: 0,
        stagger: 0.1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: containerRef.current, start: "top 70%" }
      }
    )
  }, [])

  const handleNext = () => setActiveIndex(prev => (prev < songsData.length - 1 ? prev + 1 : prev))
  const handlePrev = () => setActiveIndex(prev => (prev > 0 ? prev - 1 : prev))

  return (
    <section ref={containerRef} id="songs" className="relative w-full min-h-screen bg-[var(--color-black)] py-24 overflow-hidden flex flex-col items-center z-10">
      <div className="absolute inset-0 flex items-center justify-center -z-10 select-none pointer-events-none">
        <h1 className="font-cinzel text-[clamp(100px,20vw,300px)] text-white opacity-[0.03] whitespace-nowrap">A.R. RAHMAN</h1>
      </div>

      <div className="text-center mb-16 relative z-10">
        <p className="font-rajdhani text-[12px] text-[var(--color-gold)] tracking-[6px] mb-4">SOUNDTRACK</p>
        <h2 className="font-cinzel text-4xl md:text-5xl text-[var(--color-cream)] drop-shadow-lg mb-6">Songs</h2>
        <span className="font-rajdhani text-[11px] text-[var(--color-black)] bg-[var(--color-gold)] px-4 py-1 tracking-[4px] rounded-sm drop-shadow-[0_0_10px_rgba(200,150,12,0.5)]">
          MUSIC BY A.R. RAHMAN
        </span>
      </div>

      <div className="relative w-full h-[450px] flex items-center justify-center pt-8 z-20" style={{ perspective: '1200px' }}>
        
        {songsData.map((song, i) => {
          const offset = i - activeIndex
          const isCenter = offset === 0
          
          let transform = `translateX(${offset * 120}px) scale(${1 - Math.abs(offset)*0.15}) rotateY(${-offset * 15}deg)`
          let zIndex = 10 - Math.abs(offset)
          
          if (Math.abs(offset) > 2) {
             transform = `translateX(${offset * 100}px) scale(0) rotateY(0deg)`
          }

          if (typeof window !== 'undefined' && window.innerWidth < 768) {
            transform = `translateX(${offset * 90}vw) scale(${isCenter ? 1 : 0.8})`
          }

          return (
            <div 
              key={song.id} 
              className={`song-card absolute w-[280px] h-[380px] rounded-md transition-all duration-700 ease-out cursor-pointer overflow-hidden ${song.bg} border ${isCenter ? 'border-[rgba(200,150,12,0.5)] shadow-[0_20px_60px_rgba(0,0,0,0.8)]' : 'border-transparent opacity-60 hover:opacity-100'}`}
              style={{ transform, zIndex }}
              onClick={() => setActiveIndex(i)}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <div className="absolute top-4 left-4 font-cinzel text-5xl text-[rgba(200,150,12,0.1)] -z-10">
                  0{song.id}
                </div>

                <h3 className={`font-cinzel text-xl text-[var(--color-cream)] mb-2 transition-transform duration-300 ${isCenter ? 'scale-110' : ''}`}>
                  {song.title}
                </h3>
                <p className="font-rajdhani text-[11px] text-[var(--color-gold)] tracking-[3px] mb-8 uppercase">
                  {song.artist}
                </p>

                <button 
                  className={`w-16 h-16 rounded-full border border-[var(--color-gold)] flex items-center justify-center text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-[var(--color-black)] transition-colors ${isCenter ? 'shadow-[0_0_20px_rgba(200,150,12,0.3)] hover:scale-110' : ''}`}
                  onClick={(e) => {
                    e.stopPropagation()
                    if (isCenter) togglePlay(song)
                  }}
                >
                  {playingId === song.id ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                  ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 9-14 9V3z"/></svg>
                  )}
                </button>

                <div className="absolute bottom-6 flex items-end gap-[3px] h-8">
                  {[...Array(7)].map((_, j) => (
                    <div 
                      key={j} 
                      className={`w-[4px] bg-[var(--color-gold)] rounded-t-sm origin-bottom ${playingId === song.id ? 'animate-[wave_1s_infinite_ease-in-out]' : ''}`}
                      style={{ 
                        height: playingId === song.id ? '100%' : '20%', 
                        animationDelay: `${j * 0.1}s` 
                      }} 
                    />
                  ))}
                </div>
              </div>
            </div>
          )
        })}

        <button onClick={handlePrev} className="absolute left-4 md:left-[20%] p-4 z-30 text-[var(--color-gold)] hover:scale-125 transition-transform" disabled={activeIndex === 0}>
           <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
        <button onClick={handleNext} className="absolute right-4 md:right-[20%] p-4 z-30 text-[var(--color-gold)] hover:scale-125 transition-transform" disabled={activeIndex === songsData.length - 1}>
           <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </div>

      <div className="mt-16 flex flex-col md:flex-row gap-6 z-10 relative">
        <button className="angled-btn bg-transparent border border-[rgba(200,150,12,0.5)] text-[var(--color-cream)] font-rajdhani text-[12px] tracking-[4px] px-8 py-3 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] hover:-translate-y-1 transition-all">LISTEN ON SPOTIFY</button>
        <button className="angled-btn bg-transparent border border-[rgba(200,150,12,0.5)] text-[var(--color-cream)] font-rajdhani text-[12px] tracking-[4px] px-8 py-3 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] hover:-translate-y-1 transition-all">APPLE MUSIC</button>
      </div>

      <style jsx>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(0.3); }
          50% { transform: scaleY(1); }
        }
      `}</style>
    </section>
  )
}
