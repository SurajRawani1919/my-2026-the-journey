import { MotionConfig } from 'framer-motion'
import { AboutSection } from './components/journey/AboutSection'
import { ChallengesSection } from './components/journey/ChallengesSection'
import { ClosingSection } from './components/journey/ClosingSection'
import { HeroSection } from './components/journey/HeroSection'
import { JourneyTimeline } from './components/journey/JourneyTimeline'
import { PhysicalAISection } from './components/journey/PhysicalAISection'
import { ProjectsSection } from './components/journey/ProjectsSection'
import { TechStackSection } from './components/journey/TechStackSection'
import { BackToTop } from './components/layout/BackToTop'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ScrollProgressBar } from './components/layout/ScrollProgressBar'
import { SectionIndicator } from './components/layout/SectionIndicator'
import { BackgroundEffects } from './components/ui/BackgroundEffects'
import { Marquee } from './components/ui/Marquee'
import { profile } from './data/profile'
import { sections } from './data/sections'
import { useActiveSection } from './hooks/useActiveSection'

const SECTION_IDS = sections.map((s) => s.id)

export default function App() {
  const active = useActiveSection(SECTION_IDS)

  return (
    // reducedMotion="user": every Framer Motion transform/layout animation is
    // skipped for visitors who prefer reduced motion (opacity fades remain).
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-lime focus:px-5 focus:py-2.5 focus:font-semibold focus:text-void"
      >
        Skip to content
      </a>

      <BackgroundEffects />
      <ScrollProgressBar />
      <Navbar active={active} />

      <main id="main" tabIndex={-1} data-page-content className="outline-none">
        <HeroSection />
        <Marquee items={profile.marqueeWords} className="border-y border-white/[0.06] py-7 sm:py-9" />
        <AboutSection />
        <JourneyTimeline />
        <PhysicalAISection />
        <ProjectsSection />
        <TechStackSection />
        <ChallengesSection />
        <ClosingSection />
      </main>

      <Footer />

      <div data-page-content>
        <SectionIndicator active={active} />
        <BackToTop />
      </div>
    </MotionConfig>
  )
}
