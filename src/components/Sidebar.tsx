'use client'
import React, { useEffect, useState } from 'react'

const sections = [
  { id: 'hero', label: 'HERO' },
  { id: 'cast', label: 'CAST' },
  { id: 'updates', label: 'UPDATES' },
  { id: 'songs', label: 'SONGS' },
  { id: 'gallery', label: 'GALLERY' },
  { id: 'connect', label: 'CONNECT' }
]

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, { threshold: 0.3 })

    sections.forEach(sec => {
      const el = document.getElementById(sec.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="fixed left-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-6 z-[8000] hidden md:flex">
      <div className="absolute top-[10px] bottom-[10px] left-1/2 -translate-x-1/2 w-[1px] bg-[rgba(200,150,12,0.2)] -z-10" />
      
      {sections.map((sec) => {
        const isActive = activeSection === sec.id
        return (
          <button 
            key={sec.id}
            onClick={() => scrollTo(sec.id)}
            className="group relative flex items-center justify-center w-6 h-6 outline-none hover:scale-110 transition-transform"
          >
            <div className={`w-[8px] h-[8px] rounded-full border border-[var(--color-gold)] transition-all duration-300 ${isActive ? 'bg-[var(--color-gold)] shadow-[0_0_10px_var(--color-gold)]' : 'bg-transparent'}`} />
            
            <span className={`absolute left-8 font-rajdhani text-[10px] tracking-[3px] text-[var(--color-gold)] transition-all duration-300 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'}`}>
              {sec.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
