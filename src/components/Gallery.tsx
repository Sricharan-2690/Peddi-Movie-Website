'use client'
import { useState } from 'react'

const baseGalleryImages = [
  "/images/Peddi001.jpg",
  "/images/Peddi003.jpg",
  "/images/Peddi004.jpg",
  "/images/Peddi005.jpg",
  "/images/Peddi006.jpg",
  "/images/Peddi008.jpg",
  "/images/Peddi014.jpg",
]

const galleryImages = [...baseGalleryImages, ...baseGalleryImages] // Duplicate to double the cylinder density

export default function Gallery() {
  const [lightboxImg, setLightboxImg] = useState<string | null>(null)

  return (
    <section id="gallery" className="relative w-full min-h-screen bg-[var(--color-black3)] py-32 overflow-hidden z-10 flex flex-col items-center">
      
      <div className="text-center mb-10 md:mb-20 relative z-10 w-full px-4">
        <h2 className="font-cinzel text-5xl md:text-6xl text-[var(--color-cream)] drop-shadow-[0_0_20px_rgba(200,150,12,0.3)] mb-4">Gallery</h2>
        <p className="font-poppins text-[15px] text-[var(--color-text-dim)]">Drag or scroll to view glimpses of Peddi</p>
      </div>

      <div 
        className="relative w-full h-[500px] md:h-[600px] flex justify-center items-center perspective-[1500px] mt-10 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]" 
      >
        <div className="relative w-[180px] md:w-[320px] h-[260px] md:h-[450px] animate-carousel preserve-3d cursor-ew-resize">
          {galleryImages.map((img, i) => {
            const angle = (360 / galleryImages.length) * i
            return (
              <div
                key={i}
                className="absolute inset-0 rounded-2xl overflow-hidden cursor-pointer sepia-img hover:sepia-0 border-[3px] border-transparent hover:border-[var(--color-gold)] hover:shadow-[0_0_40px_rgba(200,150,12,0.6)] transition-all duration-300 gallery-card-3d [backface-visibility:hidden] [-webkit-backface-visibility:hidden]"
                style={{
                  '--rot-y': `${angle}deg`
                } as React.CSSProperties}
                onClick={() => setLightboxImg(img)}
              >
                <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover object-top" loading="lazy" />
              </div>
            )
          })}
        </div>
      </div>

      {lightboxImg && (
        <div 
          className="fixed inset-0 bg-[rgba(0,0,0,0.97)] z-[99999] flex items-center justify-center p-4 transition-all"
          onClick={() => setLightboxImg(null)}
        >
          <div className="relative max-w-[90vw] max-h-[90vh] animate-[bounce_0.3s_ease-out]">
            <img src={lightboxImg} alt="Enlarged" className="w-full h-full object-contain max-h-[90vh] rounded-md shadow-[0_0_50px_rgba(200,150,12,0.2)]" />
            <button className="absolute -top-10 right-0 text-[var(--color-gold)] font-rajdhani text-[14px] tracking-[4px] hover:text-white transition-colors">CLOSE X</button>
          </div>
        </div>
      )}

      <style>{`
         @keyframes spinCarousel {
           0% { transform: rotateY(0deg); }
           100% { transform: rotateY(-360deg); }
         }
         .preserve-3d {
           transform-style: preserve-3d;
         }
         .animate-carousel {
           animation: spinCarousel 35s linear infinite;
           will-change: transform;
         }
         .animate-carousel:hover {
           animation-play-state: paused;
         }
         .gallery-card-3d {
           transform: rotateY(var(--rot-y)) translateZ(-350px);
           will-change: transform;
         }
         @media (min-width: 768px) {
           .gallery-card-3d {
             transform: rotateY(var(--rot-y)) translateZ(-850px);
           }
         }
      `}</style>
    </section>
  )
}
