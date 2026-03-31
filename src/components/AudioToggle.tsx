'use client'
import { useState, useRef, useEffect } from 'react'

export default function AudioToggle() {
  const [isPlaying, setIsPlaying] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Only attempt if audio isn't already created
    if (!audioRef.current) {
      audioRef.current = new Audio(encodeURI('/audios/Peddi First Shot (Ost).mp3')) 
      audioRef.current.loop = true
      audioRef.current.volume = 0.3
    }
  }, [])

  const toggleSound = () => {
    if (!audioRef.current) return
    if (isPlaying) {
      audioRef.current.pause()
    } else {
      window.dispatchEvent(new CustomEvent('globalAudioPlay', { detail: { source: 'ambient' } }))
      audioRef.current.play().catch(e => console.warn('Audio play restricted by browser:', e))
    }
    setIsPlaying(!isPlaying)
  }

  useEffect(() => {
    const handleGlobalPlay = (e: any) => {
      if (e.detail?.source !== 'ambient') {
        if (audioRef.current && isPlaying) {
          audioRef.current.pause()
          setIsPlaying(false)
        }
      }
    }
    window.addEventListener('globalAudioPlay', handleGlobalPlay)
    return () => window.removeEventListener('globalAudioPlay', handleGlobalPlay)
  }, [isPlaying])

  return (
    <button 
      onClick={toggleSound}
      className={`fixed top-8 right-8 z-[9000] flex items-center gap-2 text-[var(--color-gold)] font-rajdhani text-[11px] tracking-[4px] hover:text-[var(--color-gold-bright)] transition-colors ${isPlaying ? 'animate-pulse' : ''}`}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {isPlaying ? (
          <>
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>
          </>
        ) : (
          <>
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
            <line x1="23" y1="9" x2="17" y2="15"></line>
            <line x1="17" y1="9" x2="23" y2="15"></line>
          </>
        )}
      </svg>
      <span>{isPlaying ? 'AMBIENCE ON' : 'AMBIENCE OFF'}</span>
    </button>
  )
}
