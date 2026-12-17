import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type MouseEvent, type RefObject } from 'react'
import { profile } from '../../data/profile'
import { sections } from '../../data/sections'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { EASE_OUT_EXPO } from '../../lib/motion'
import { cn } from '../../lib/utils'
import type { SectionId } from '../../types'
import { LinkedInButton } from '../ui/LinkedInButton'
import { PageContainer } from './PageContainer'

const NAV_SECTIONS = sections.filter((s) => s.id !== 'top')

interface NavbarProps {
  active: SectionId
}

export function Navbar({ active }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const { scrollY } = useScroll()
  const activeMeta = sections.find((s) => s.id === active) ?? sections[0]
  // Stable identity: MobileMenu's focus/inert effect depends on it.
  const closeMenu = useCallback(() => setMenuOpen(false), [])

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24))

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color] duration-500',
          scrolled || menuOpen ? 'border-white/[0.06] bg-void/75 backdrop-blur-xl' : 'border-transparent bg-transparent',
        )}
      >
        <PageContainer className="flex h-16 items-center justify-between gap-4">
          {/* Brand */}
          <a href="#top" className="group flex shrink-0 items-center gap-3" aria-label={`My ${profile.year}: back to the top`}>
            <span className="grid size-9 place-items-center rounded-xl bg-grad-violet-blue font-display text-[0.8rem] font-bold tracking-tight text-white shadow-[0_0_24px_-6px_rgb(168_85_247/0.8)] transition-transform duration-500 group-hover:rotate-[-6deg]">
              {profile.initials}
            </span>
            <span className="font-mono text-xs tracking-[0.22em] text-white/90">
              MY <span className="text-lime">{profile.year}</span>
            </span>
          </a>

          {/* Active section — compact screens */}
          <div className="min-w-0 flex-1 overflow-hidden lg:hidden" aria-hidden="true">
            <AnimatePresence mode="wait" initial={false}>
              {active !== 'top' && (
                <motion.p
                  key={active}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  className="truncate text-center font-mono text-[0.7rem] uppercase tracking-[0.18em] text-mist"
                >
                  <span className="text-lime">{activeMeta.index}</span> · {activeMeta.navLabel}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Desktop navigation with a floating active-section pill */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 rounded-full border border-white/[0.07] bg-white/[0.03] p-1 backdrop-blur-md">
              {NAV_SECTIONS.map((section) => {
                const isActive = section.id === active
                return (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={cn(
                        'relative isolate block rounded-full px-3.5 py-1.5 text-[0.8rem] font-medium transition-colors duration-300',
                        isActive ? 'text-white' : 'text-mist hover:text-white',
                      )}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-pill"
                          className="absolute inset-0 -z-10 rounded-full bg-white/[0.09] ring-1 ring-white/10"
                          transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        />
                      )}
                      {section.navLabel}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <LinkedInButton variant="icon" className="hidden lg:inline-flex" />
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/[0.04] text-white transition-colors hover:bg-white/[0.08] lg:hidden"
            >
              <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
              {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            </button>
          </div>
        </PageContainer>
      </header>

      {/* Rendered outside <header>: its backdrop-filter would otherwise trap position: fixed. */}
      <MobileMenu open={menuOpen} active={active} onClose={closeMenu} toggleRef={toggleRef} />
    </>
  )
}

interface MobileMenuProps {
  open: boolean
  active: SectionId
  onClose: () => void
  toggleRef: RefObject<HTMLButtonElement | null>
}

function MobileMenu({ open, active, onClose, toggleRef }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  // While open: lock page scroll, make the page behind inert, focus the first
  // link, close on Escape, and hand focus back to the toggle afterwards.
  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    const background = document.querySelectorAll<HTMLElement>('[data-page-content]')
    const toggle = toggleRef.current

    root.style.overflow = 'hidden'
    background.forEach((el) => el.setAttribute('inert', ''))
    panelRef.current?.querySelector<HTMLElement>('a')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    const closeOnDesktop = () => {
      if (window.matchMedia('(min-width: 1024px)').matches) onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', closeOnDesktop)

    return () => {
      root.style.overflow = ''
      background.forEach((el) => el.removeAttribute('inert'))
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', closeOnDesktop)
      toggle?.focus({ preventScroll: true })
    }
  }, [open, onClose, toggleRef])

  const goTo = (event: MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    event.preventDefault()
    onClose()
    // Wait for the scroll lock to be released before scrolling.
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' })
      history.replaceState(null, '', `#${id}`)
    })
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          ref={panelRef}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-void/95 backdrop-blur-2xl lg:hidden"
        >
          <PageContainer className="flex min-h-full flex-col py-8">
            <nav aria-label="Mobile">
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
                className="divide-y divide-white/[0.06]"
              >
                {NAV_SECTIONS.map((section) => (
                  <motion.li
                    key={section.id}
                    variants={{
                      hidden: { opacity: 0, x: -20 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE_OUT_EXPO } },
                    }}
                  >
                    <a
                      href={`#${section.id}`}
                      onClick={(event) => goTo(event, section.id)}
                      aria-current={section.id === active ? 'true' : undefined}
                      className="group flex items-baseline gap-5 py-4"
                    >
                      <span className="font-mono text-xs text-lime">{section.index}</span>
                      <span
                        className={cn(
                          'font-display text-3xl font-semibold uppercase tracking-tight transition-colors',
                          section.id === active ? 'text-white' : 'text-white/60 group-hover:text-white',
                        )}
                      >
                        {section.navLabel}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>
            <div className="mt-auto flex flex-col gap-4 pt-10">
              <LinkedInButton variant="secondary" className="w-full" />
              <p className="text-center font-mono text-[0.7rem] uppercase tracking-[0.2em] text-mist">
                {profile.name} · {profile.year}
              </p>
            </div>
          </PageContainer>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
