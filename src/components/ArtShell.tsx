import ClickSpark from '@/components/ClickSpark'
import Noise from '@/components/Noise'

export default function ArtShell({ children }: { children: React.ReactNode }) {
  return (
    <ClickSpark sparkColor="#7c3aed" sparkCount={10} sparkRadius={18} duration={450}>
      <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.04] mix-blend-multiply">
        <Noise patternAlpha={8} patternRefreshInterval={4} />
      </div>
      {children}
    </ClickSpark>
  )
}
