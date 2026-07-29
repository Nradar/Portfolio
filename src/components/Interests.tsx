import FadeContent from '@/components/FadeContent'
import SectionHeader from '@/components/SectionHeader'
import { interests } from '@/data/portfolio'

export default function Interests() {
  return (
    <section id="interests" className="py-20 md:py-24 px-5 sm:px-6 border-t border-border">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="Interests" title="Beyond engineering" />

        <FadeContent blur duration={700} delay={100}>
          <p className="text-muted-foreground text-base sm:text-lg leading-relaxed font-light max-w-2xl mb-8">
            {interests.blurb}
          </p>

          <ul className="flex flex-wrap gap-3">
            {interests.items.map((item) => (
              <li
                key={item}
                className="text-sm px-4 py-2 rounded-full border border-border bg-card text-foreground/80 shadow-sm"
              >
                {item}
              </li>
            ))}
          </ul>
        </FadeContent>
      </div>
    </section>
  )
}
