'use client'
import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const updatesData = [
  {
    id: 1,
    date: "March 27, 2026",
    category: "Birthday Surprise",
    headline: "Peddi Teaser Drops on RC's Birthday",
    body: "Ram Charan surprised 12 crore fans worldwide with the official teaser on his birthday. Social media broke records — #PeddiPehelwan trended No.1 globally.",
    imgUrl: "/images/Peddi018.jpg"
  },
  {
    id: 2,
    date: "March 15, 2026",
    category: "Music",
    headline: "AR Rahman Drops 'Chikiri Chikiri' — 300M Views",
    body: "The folk-fusion anthem by AR Rahman has crossed 300 million views in record time. Rahman himself called it 'music born from Andhra soil.'",
    imgUrl: "/images/Peddi019.jpg"
  },
  {
    id: 3,
    date: "February 28, 2026",
    category: "Behind The Scenes",
    headline: "8 Months of Akhara — RC's Physical Transformation",
    body: "Ram Charan trained every morning at 5 AM in real muddy akharas. Gada lifts, oil wrestling, village games — the transformation is unlike anything before.",
    imgUrl: "/images/Peddi022.jpg"
  }
]

export default function Updates() {
  const containerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cards = gsap.utils.toArray('.update-card') as HTMLElement[]
    
    cards.forEach((card, i) => {
      const isLeft = i % 2 === 0
      gsap.fromTo(card,
        { 
          opacity: 0, 
          x: isLeft ? -50 : 50,
          y: 50
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      )
    })
  }, [])

  return (
    <section ref={containerRef} id="updates" className="relative w-full bg-[var(--color-black2)] py-24 md:py-32 z-10">
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg width=\\'20\\' height=\\'20\\' viewBox=\\'0 0 20 20\\' xmlns=\\'http://www.w3.org/2000/svg\\'%3E%3Cg fill=\\'%23d4b896\\' fill-opacity=\\'1\\' fill-rule=\\'evenodd\\'%3E%3Ccircle cx=\\'3\\' cy=\\'3\\' r=\\'3\\'/%3E%3Ccircle cx=\\'13\\' cy=\\'13\\' r=\\'3\\'/%3E%3C/g%3E%3C/svg%3E')" }} />

      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        <div className="text-center mb-24">
          <p className="font-rajdhani text-[12px] text-[var(--color-gold)] tracking-[6px] mb-4 uppercase">LATEST FROM THE SET</p>
          <h2 className="font-cinzel text-4xl md:text-5xl text-[var(--color-cream)] drop-shadow-lg">Updates</h2>
        </div>

        <div className="flex flex-col gap-24">
          {updatesData.map((update, idx) => {
            const isReverse = idx % 2 !== 0
            
            return (
              <div key={update.id} className={`update-card flex flex-col ${isReverse ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-10 md:gap-16 group`}>
                
                {/* Image Side */}
                <div className="w-full md:w-3/5 relative overflow-hidden group-hover:scale-[1.03] transition-transform duration-700 ease-out border border-transparent group-hover:border-[var(--color-gold)] transition-colors">
                  <div className="aspect-[16/10] bg-cover bg-center sepia-img transition-all duration-700 group-hover:sepia-0" style={{ backgroundImage: `url(${update.imgUrl})` }} />
                  
                  {/* Decorative Corners */}
                  <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-[var(--color-gold)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-[var(--color-gold)] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>

                {/* Text Side */}
                <div className="w-full md:w-2/5 flex flex-col items-start px-2">
                  <div className="inline-flex items-center gap-2 mb-4">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-gold)] animate-pulse" />
                    <span className="font-rajdhani text-[11px] text-[var(--color-gold)] tracking-[4px] uppercase">
                      {update.date} &middot; {update.category}
                    </span>
                  </div>
                  
                  <h3 className="font-cinzel text-2xl md:text-[28px] leading-snug text-[var(--color-cream)] mb-6">
                    {update.headline}
                  </h3>
                  
                  <p className="font-poppins text-[14px] text-[var(--color-text-dim)] leading-[1.9] mb-8">
                    {update.body}
                  </p>
                  
                  <a href="#" className="inline-flex flex-col text-[var(--color-gold)] hover:text-[var(--color-gold-bright)] transition-colors">
                    <span className="font-rajdhani text-[12px] tracking-[4px] mb-1">READ MORE</span>
                    <span className="h-[1px] bg-[var(--color-gold)] w-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                  </a>
                </div>

              </div>
            )
          })}
        </div>
      </div>

      {/* Marquee Ticker Strip */}
      <div className="w-full mt-32 border-y border-[var(--color-gold-dim)] bg-[rgba(200,150,12,0.08)] overflow-hidden flex items-center h-[50px]">
        <div className="flex animate-[ticker_30s_linear_infinite] hover:[animation-play-state:paused] whitespace-nowrap min-w-max">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="font-rajdhani text-[12px] text-[var(--color-gold)] tracking-[4px] px-4">
              RAM CHARAN &nbsp;&middot;&nbsp; PEDDI PEHELWAN &nbsp;&middot;&nbsp; APRIL 30 &nbsp;&middot;&nbsp; BUCHI BABU SANA &nbsp;&middot;&nbsp; AR RAHMAN &nbsp;&middot;&nbsp; WORLDWIDE RELEASE &nbsp;&middot;&nbsp; #PeddiPehelwan &nbsp;&middot;&nbsp; IN CINEMAS &nbsp;&middot;&nbsp; DOLBY CINEMA &nbsp;&middot;&nbsp; IMAX &nbsp;&middot;&nbsp; 4DX &nbsp;&middot;&nbsp;
            </span>
          ))}
        </div>
      </div>

    </section>
  )
}
