'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    
    gsap.to(barRef.current, {
      scaleX: 1,
      ease: "none",
      transformOrigin: "left center",
      scrollTrigger: {
        trigger: document.documentElement,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.1
      }
    })
  }, [])

  return (
    <div 
      ref={barRef}
      className="fixed top-0 left-0 h-[2px] w-full bg-gradient-to-r from-[var(--color-gold-dim)] to-[var(--color-gold-bright)] z-[9900] shadow-[0_0_12px_var(--color-gold)] origin-left scale-x-0"
    />
  )
}
