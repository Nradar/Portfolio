import FadeContent from '@/components/FadeContent'

type SectionHeaderProps = {
  label: string
  title?: string
}

export default function SectionHeader({ label, title }: SectionHeaderProps) {
  return (
    <FadeContent blur duration={700}>
      <div className="mb-12">
        <p className="text-[11px] uppercase tracking-[0.4em] text-primary/70 mb-3">
          {label}
        </p>
        {title && (
          <h2 className="text-2xl sm:text-3xl font-semibold text-foreground tracking-tight">
            {title}
          </h2>
        )}
      </div>
    </FadeContent>
  )
}
