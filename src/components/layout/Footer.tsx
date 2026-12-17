import { ArrowUp } from 'lucide-react'
import { profile } from '../../data/profile'
import { buttonClasses } from '../ui/Button'
import { LinkedInButton } from '../ui/LinkedInButton'
import { PageContainer } from './PageContainer'

export function Footer() {
  return (
    <footer data-page-content className="relative border-t border-white/[0.06]">
      <PageContainer className="flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-bold uppercase tracking-tight">
            My <span className="text-gradient">{profile.year}</span> <span className="text-mist">— The Journey</span>
          </p>
          <p className="mt-1.5 text-sm text-mist">
            {profile.name} · {profile.title} · {profile.company}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <LinkedInButton variant="icon" />
          <a href="#top" className={buttonClasses('secondary', 'px-5 py-2.5 text-sm')}>
            Back to top
            <ArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </PageContainer>
      <PageContainer className="pb-10">
        <p className="text-xs text-mist/80">
          © {profile.year} {profile.name}. Designed and built with React, TypeScript, Tailwind CSS and Framer Motion.
        </p>
      </PageContainer>
    </footer>
  )
}
