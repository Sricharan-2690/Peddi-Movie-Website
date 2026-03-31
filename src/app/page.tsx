import SmoothScroll from '@/components/SmoothScroll'
import Cursor from '@/components/Cursor'
import Particles from '@/components/Particles'
import AudioToggle from '@/components/AudioToggle'
import ScrollProgress from '@/components/ScrollProgress'
import Sidebar from '@/components/Sidebar'

import Hero from '@/components/Hero'
import Cast from '@/components/Cast'
import VideoSection from '@/components/VideoSection'
import Updates from '@/components/Updates'
import Songs from '@/components/Songs'
import Gallery from '@/components/Gallery'
import Booking from '@/components/Booking'

export default function Home() {
  return (
    <SmoothScroll>
      <Cursor />
      <Particles />
      <AudioToggle />
      <ScrollProgress />
      <Sidebar />
      
      <main className="w-full flex flex-col items-center min-h-screen">
        <Hero />
        <Cast />
        <VideoSection />
        <Updates />
        <Songs />
        <Gallery />
        <Booking />
      </main>
    </SmoothScroll>
  )
}
