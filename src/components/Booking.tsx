'use client'
import { useEffect, useState } from 'react'

export default function Booking() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0, hours: 0, minutes: 0, seconds: 0
  })

  useEffect(() => {
    const targetDate = new Date('2026-04-30T00:00:00').getTime()

    const updateTimer = () => {
      const now = new Date().getTime()
      const diff = targetDate - now

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000)
      })
    }

    updateTimer()
    const interval = setInterval(updateTimer, 1000)
    return () => clearInterval(interval)
  }, [])

  const fmt = (num: number) => num.toString().padStart(2, '0')

  return (
    <section id="connect" className="relative w-full min-h-screen bg-[var(--color-black)] flex flex-col items-center justify-center pt-24 pb-12 overflow-hidden z-10">
      <h1 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-cinzel-dec text-[clamp(150px,20vw,350px)] text-[var(--color-gold)] opacity-[0.025] select-none pointer-events-none whitespace-nowrap">
        PEDDI
      </h1>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vh] bg-[radial-gradient(ellipse_at_center,rgba(200,150,12,0.06)_0%,transparent_60%)] pointer-events-none -z-10" />

      <div className="relative z-10 text-center flex flex-col items-center w-full max-w-5xl px-4 h-full">
        
        <h2 className="font-cinzel text-4xl md:text-[52px] font-bold text-[var(--color-gold-bright)] drop-shadow-[0_0_40px_rgba(200,150,12,0.5)] mb-2 mt-auto">APRIL 30, 2026</h2>
        <p className="font-rajdhani text-[14px] text-[var(--color-cream)] tracking-[6px] mb-12 uppercase">IN CINEMAS WORLDWIDE</p>

        <div className="flex items-start justify-center gap-4 md:gap-10 mb-16 w-full">
          <div className="flex flex-col items-center flex-1 md:flex-none">
            <span className="font-cinzel-dec text-[40px] md:text-[80px] leading-none text-[var(--color-gold)] drop-shadow-[0_0_40px_rgba(200,150,12,0.5)]">{fmt(timeLeft.days)}</span>
            <span className="font-rajdhani text-[10px] text-[var(--color-text-dim)] tracking-[4px] mt-2">DAYS</span>
          </div>
          <span className="font-rajdhani text-2xl md:text-4xl text-[var(--color-gold-dim)] transform translate-y-2 md:translate-y-4">&middot;</span>
          <div className="flex flex-col items-center flex-1 md:flex-none">
            <span className="font-cinzel-dec text-[40px] md:text-[80px] leading-none text-[var(--color-gold)] drop-shadow-[0_0_40px_rgba(200,150,12,0.5)]">{fmt(timeLeft.hours)}</span>
            <span className="font-rajdhani text-[10px] text-[var(--color-text-dim)] tracking-[4px] mt-2">HOURS</span>
          </div>
          <span className="font-rajdhani text-2xl md:text-4xl text-[var(--color-gold-dim)] transform translate-y-2 md:translate-y-4">&middot;</span>
          <div className="flex flex-col items-center flex-1 md:flex-none">
            <span className="font-cinzel-dec text-[40px] md:text-[80px] leading-none text-[var(--color-gold)] drop-shadow-[0_0_40px_rgba(200,150,12,0.5)]">{fmt(timeLeft.minutes)}</span>
            <span className="font-rajdhani text-[10px] text-[var(--color-text-dim)] tracking-[4px] mt-2">MINUTES</span>
          </div>
          <span className="font-rajdhani text-2xl md:text-4xl text-[var(--color-gold-dim)] transform translate-y-2 md:translate-y-4 hidden md:block">&middot;</span>
          <div className="flex-col items-center flex-1 md:flex-none hidden md:flex">
            <span className="font-cinzel-dec text-[40px] md:text-[80px] leading-none text-[var(--color-gold)] drop-shadow-[0_0_40px_rgba(200,150,12,0.5)]">{fmt(timeLeft.seconds)}</span>
            <span className="font-rajdhani text-[10px] text-[var(--color-text-dim)] tracking-[4px] mt-2">SECONDS</span>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 mb-6">
          <span className="font-rajdhani text-[11px] text-[var(--color-cream)] border border-[rgba(200,150,12,0.2)] px-4 py-1.5 uppercase tracking-[2px]">Telugu &middot; Tamil &middot; Hindi &middot; Malayalam &middot; Kannada</span>
        </div>
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <span className="font-cinzel text-[13px] text-[var(--color-gold)] border border-[rgba(200,150,12,0.4)] px-4 py-1 tracking-[2px]">DOLBY CINEMA</span>
          <span className="font-cinzel text-[13px] text-[var(--color-gold)] border border-[rgba(200,150,12,0.4)] px-4 py-1 tracking-[2px]">IMAX</span>
          <span className="font-cinzel text-[13px] text-[var(--color-gold)] border border-[rgba(200,150,12,0.4)] px-4 py-1 tracking-[2px]">4DX</span>
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-6 w-full mb-24">
          <button className="angled-btn bg-[var(--color-gold)] text-[var(--color-black)] font-rajdhani text-[14px] tracking-[4px] py-4 px-10 hover:bg-[var(--color-gold-bright)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(200,150,12,0.4)] transition-all uppercase">
            &#127915; BOOK ON BOOKMYSHOW
          </button>
          <button className="angled-btn bg-transparent border border-[var(--color-gold-dim)] text-[var(--color-cream)] font-rajdhani text-[14px] tracking-[4px] py-4 px-10 hover:border-[var(--color-gold)] hover:text-[var(--color-gold)] hover:-translate-y-1 transition-all uppercase">
            &#127915; BOOK ON PAYTM
          </button>
        </div>

        <div className="w-full flex flex-col md:flex-row justify-between items-center border-t border-[rgba(200,150,12,0.1)] pt-8 mt-auto gap-8 md:gap-0">
          <div className="flex gap-4">
             <a href="#" aria-label="Instagram" className="w-11 h-11 flex items-center justify-center rounded-full border border-[rgba(200,150,12,0.2)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black hover:border-[var(--color-gold)] transition-all">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
             </a>
             <a href="#" aria-label="YouTube" className="w-11 h-11 flex items-center justify-center rounded-full border border-[rgba(200,150,12,0.2)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black hover:border-[var(--color-gold)] transition-all">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>
             </a>
             <a href="#" aria-label="Twitter" className="w-11 h-11 flex items-center justify-center rounded-full border border-[rgba(200,150,12,0.2)] text-[var(--color-gold)] hover:bg-[var(--color-gold)] hover:text-black hover:border-[var(--color-gold)] transition-all">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
             </a>
          </div>

          <div className="text-center md:text-right">
            <h4 className="font-cinzel text-[20px] md:text-2xl text-[var(--color-gold)] drop-shadow-[0_0_10px_rgba(200,150,12,0.3)] mb-2">
              #PeddiPehelwan &middot; #PeddiOnApr30
            </h4>
            <p className="font-poppins text-[13px] text-[var(--color-text-dim)]">
              Share your excitement with the world
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
