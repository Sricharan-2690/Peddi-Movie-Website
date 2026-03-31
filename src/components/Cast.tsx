'use client'

const castData = [
  {
    id: 1,
    actor: "RAM CHARAN",
    character: "PEDDI",
    photo: "/images/Peddi003.jpg",
    desc: "From the mud of the akhara to the hearts of millions. Peddi is raw, unstoppable, and real. Ram Charan trained 8 months — 5 AM sessions, gada lifts, village dust."
  },
  {
    id: 2,
    actor: "JANHVI KAPOOR",
    character: "ACHIYYAMMA",
    photo: "/images/Peddi004.jpg",
    desc: "The soul of the village. Grace that hides iron will. Achiyyamma stands beside Peddi not behind him."
  },
  {
    id: 3,
    actor: "SHIVA RAJKUMAR",
    character: "GOURNAIDU",
    photo: "/images/Peddi005.jpg",
    desc: "The mountain that Peddi must move. Gournaidu is power, tradition, and unrelenting will."
  },
  {
    id: 4,
    actor: "JAGAPATHI BABU",
    character: "APPALASOORI",
    photo: "/images/Peddi006.jpg",
    desc: "The elder who sees fire in a boy's eyes before anyone else does."
  },
  {
    id: 5,
    actor: "DIVYENDU SHARMA",
    character: "RAM BUJJI",
    photo: "/images/Peddi008.jpg",
    desc: "Comic gold. Loyal to the bone. Ram Bujji is the laugh in Peddi's storm."
  },
  {
    id: 6,
    actor: "BOMAN IRANI",
    character: "SPECIAL ROLE",
    photo: "/images/Peddi014.jpg",
    desc: "A role shrouded in mystery. His arrival changes everything."
  }
]

export default function Cast() {
  return (
    <>
      <section id="cast" className="relative w-full bg-[var(--color-black)]">
        
        {/* INTRO PANEL */}
        <div className="sticky top-0 h-screen w-full flex flex-col items-center justify-center bg-[var(--color-black3)] overflow-hidden z-[1]">
            <div className="text-center px-4 max-w-2xl relative z-10">
              <p className="font-rajdhani text-[12px] text-[var(--color-gold)] tracking-[6px] mb-4">THE PEOPLE OF PEDDI</p>
              <h2 className="font-cinzel text-5xl md:text-6xl text-[var(--color-cream)] mb-6 drop-shadow-lg">Cast & Crew</h2>
              <p className="font-poppins text-[15px] text-[var(--color-text-dim)] mb-12">Scroll down to meet the characters</p>
              <div className="text-[var(--color-gold)] animate-[bounce_2s_infinite] flex justify-center mt-8">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mx-auto select-none">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <polyline points="19 12 12 19 5 12"></polyline>
                </svg>
              </div>
            </div>
            {/* Cinematic faint radial light behind text */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[radial-gradient(circle_at_center,rgba(200,150,12,0.05),transparent_70%)] pointer-events-none" />
        </div>

        {/* CAST PANELS - Pure CSS Sticky Parallax Stacking */}
        {castData.map((cast, idx) => (
          <div 
            key={cast.id} 
            className="sticky top-0 h-screen w-full flex items-end md:items-center overflow-hidden shadow-[0_-20px_60px_rgba(0,0,0,0.95)]" 
            style={{ zIndex: idx + 2 }}
          >
            {/* Background Image */}
            <div 
              className="absolute inset-0 w-full h-full bg-cover bg-top md:bg-[center_top_-50px] -z-10 sepia-img"
              style={{ backgroundImage: `url(${cast.photo})` }}
            />
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[rgba(4,3,10,1)] via-[rgba(4,3,10,0.7)] to-transparent pointer-events-none -z-10" />

            {/* Text Content */}
            <div className="relative w-full max-w-7xl mx-auto px-6 md:px-12 pb-[15vh] md:pb-0">
              <div className="max-w-[600px]">
                <p className="font-rajdhani text-[11px] text-[var(--color-gold)] tracking-[6px] mb-2 uppercase drop-shadow-md">
                  {cast.actor} IS
                </p>
                <h3 className="font-cinzel text-5xl md:text-[60px] text-[var(--color-cream)] leading-[1.1] mb-6 drop-shadow-lg">
                  {cast.character}
                </h3>
                
                <div className="w-[50px] h-[2px] bg-[var(--color-gold)] mb-6 shadow-[0_0_10px_rgba(200,150,12,0.8)]" />
                
                <p className="font-poppins text-[15px] md:text-[16px] text-[rgba(255,255,255,0.7)] leading-[1.9] mb-10 drop-shadow-md">
                  {cast.desc}
                </p>
                
                <a href="#" className="group inline-flex flex-col text-[var(--color-gold)] hover:text-[var(--color-gold-bright)] transition-colors">
                  <span className="font-rajdhani text-[12px] tracking-[4px] mb-[6px]">EXPLORE ROLE</span>
                  <span className="h-[1px] bg-[var(--color-gold)] w-full scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
                </a>
              </div>
            </div>

            {/* Progress indicator bottom corner */}
            <div className="absolute bottom-12 right-12 mix-blend-overlay opacity-30 hidden md:block select-none pointer-events-none">
               <h1 className="font-cinzel text-[200px] leading-none text-transparent [-webkit-text-stroke:2px_var(--color-gold)]">0{idx + 1}</h1>
            </div>
          </div>
        ))}
      </section>

      {/* CREW STRIP */}
      <section className="relative w-full bg-[var(--color-black2)] py-12 md:py-20 border-y border-[rgba(200,150,12,0.15)] z-[20]">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-center items-center gap-10 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-[var(--color-gold-dim)] text-center w-full">
            
            <div className="w-full md:w-1/5 py-4 md:py-0 px-4">
              <p className="font-rajdhani text-[10px] text-[var(--color-gold)] tracking-[4px] mb-2">DIRECTION</p>
              <h4 className="font-cinzel text-[20px] text-[var(--color-cream)]">Buchi Babu Sana</h4>
            </div>

            <div className="w-full md:w-1/5 py-4 md:py-0 px-4">
              <p className="font-rajdhani text-[10px] text-[var(--color-gold)] tracking-[4px] mb-2">MUSIC</p>
              <h4 className="font-cinzel text-[20px] text-[var(--color-cream)]">A.R. Rahman</h4>
            </div>

            <div className="w-full md:w-1/5 py-4 md:py-0 px-4">
              <p className="font-rajdhani text-[10px] text-[var(--color-gold)] tracking-[4px] mb-2">PRODUCTION</p>
              <h4 className="font-cinzel text-[20px] text-[var(--color-cream)]">Mythri Movie Makers</h4>
            </div>

            <div className="w-full md:w-1/5 py-4 md:py-0 px-4">
              <p className="font-rajdhani text-[10px] text-[var(--color-gold)] tracking-[4px] mb-2">DOP</p>
              <h4 className="font-cinzel text-[20px] text-[var(--color-cream)]">Rathnavelu</h4>
            </div>

            <div className="w-full md:w-1/5 py-4 md:py-0 px-4">
              <p className="font-rajdhani text-[10px] text-[var(--color-gold)] tracking-[4px] mb-2">EDITING</p>
              <h4 className="font-cinzel text-[20px] text-[var(--color-cream)]">Antony</h4>
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
