import { getSection } from '../../data/sections'
import { SectionWrapper } from '../layout/SectionWrapper'
import { SectionHeading } from '../ui/SectionHeading'
import { IdentityCards } from './IdentityCards'
import { IntroText } from './IntroText'
import { YearAtGlance } from './YearAtGlance'

/** 02 · The person behind the code */
export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading section={getSection('about')} />
        </div>
        <div className="lg:col-span-7 lg:pt-14">
          <IntroText />
        </div>
      </div>

      <IdentityCards className="mt-20 lg:mt-28" />
      <YearAtGlance className="mt-6" />
    </SectionWrapper>
  )
}
