'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)
  const scrollIndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.to(bgRef.current, {
      yPercent: 40,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    })

    const tl = gsap.timeline()
    
    tl.fromTo(bgRef.current, 
      { scale: 1.1, opacity: 0 },
      { scale: 1.0, opacity: 1, duration: 1.5, ease: "power2.out" }
    )

    if (scrollIndRef.current) {
      tl.fromTo(scrollIndRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
        `-=${0.5}`
      )
    }

  }, [])

  return (
    <section ref={containerRef} id="hero" className="relative w-full h-screen overflow-hidden flex items-center justify-center z-10">
      <div 
        ref={bgRef}
        className="absolute inset-0 w-full h-full -z-10 bg-cover bg-center parallax-bg opacity-0 brightness-[1.35]"
        style={{ backgroundImage: "url('/images/et00439772-usfbnptffh-landscape.avif')" }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(4,3,10,0.2)] via-transparent 25% to-[rgba(4,3,10,1.0)] 65% pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-[rgba(4,3,10,0.8)] via-transparent 25% via-transparent 75% to-[rgba(4,3,10,0.8)] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(92,58,30,0.25)_0%,transparent_70%)] pointer-events-none -z-10" />

      <div ref={scrollIndRef} className="absolute bottom-12 flex flex-col items-center gap-4 opacity-0 pointer-events-none">
        <div className="w-[1px] h-[40px] bg-gradient-to-b from-transparent via-[var(--color-gold)] to-transparent animate-[pulse_2s_infinite] origin-bottom scale-y-150" />
        <span className="font-rajdhani text-[9px] text-[var(--color-gold)] tracking-[5px]">SCROLL TO EXPLORE</span>
      </div>

      <div className="absolute bottom-0 w-full flex flex-col items-center bg-transparent">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--color-gold-dim)] via-[var(--color-gold)] via-[var(--color-gold-dim)] to-transparent opacity-50" />
        <div className="py-2">
          <p className="font-rajdhani text-[9px] text-[var(--color-text-dim)] tracking-[5px] text-center w-full">
            MYTHRI MOVIE MAKERS &nbsp;&middot;&nbsp; VRIDDHI CINEMAS &nbsp;&middot;&nbsp; SUKUMAR WRITINGS
          </p>
        </div>
      </div>
    </section>
  )
}
