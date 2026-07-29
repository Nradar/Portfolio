import DecryptedText from '@/components/DecryptedText'
import LiquidEther from '@/components/LiquidEther'
import { personalInfo } from '@/data/portfolio'
import { ArrowDown } from 'lucide-react'
import { GitHubIcon, LinkedInIcon } from '@/components/icons'

export default function Hero() {
  return (
    <section className="relative min-h-[90svh] flex flex-col items-center justify-center overflow-hidden px-5 sm:px-6">
      <div className="absolute inset-0 opacity-60">
        <LiquidEther
          colors={['#ddd6fe', '#fbcfe8', '#e9d5ff']}
          mouseForce={20}
          cursorSize={90}
          autoDemo
          autoSpeed={0.3}
          autoIntensity={1.2}
          resolution={0.4}
          className="w-full h-full"
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/85 to-background" />

      <div className="relative z-10 w-full max-w-2xl mx-auto text-center pt-24 pb-20">
        <h1 className="mb-5 font-bold tracking-tight leading-[1.1]">
          {personalInfo.nameLines.map((line) => (
            <span
              key={line}
              className="block text-[clamp(2rem,7vw,3.75rem)] text-foreground"
            >
              <DecryptedText
                text={line}
                animateOn="view"
                sequential
                speed={40}
                maxIterations={10}
                parentClassName="inline"
                className="text-inherit"
                encryptedClassName="text-violet-400/50"
              />
            </span>
          ))}
        </h1>

        <p className="text-muted-foreground text-base sm:text-lg leading-relaxed font-light max-w-xl mx-auto mb-10">
          {personalInfo.intro}
        </p>

        <div className="flex items-center justify-center gap-6">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <GitHubIcon />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedInIcon />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="text-sm text-primary/80 hover:text-primary transition-colors"
          >
            {personalInfo.email}
          </a>
        </div>
      </div>

      <a
        href="#projects"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground/50 hover:text-primary transition-colors"
        aria-label="Scroll to projects"
      >
        <ArrowDown size={20} className="animate-bounce" />
      </a>
    </section>
  )
}
