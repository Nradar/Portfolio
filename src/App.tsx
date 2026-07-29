import ArtShell from '@/components/ArtShell'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Interests from '@/components/Interests'
import Footer from '@/components/Footer'

export default function App() {
  return (
    <ArtShell>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
        <Navbar />
        <main>
          <Hero />
          <Projects />
          <Interests />
        </main>
        <Footer />
      </div>
    </ArtShell>
  )
}
