import FadeContent from '@/components/FadeContent'
import SectionHeader from '@/components/SectionHeader'
import SpotlightCard from '@/components/SpotlightCard'
import { projects, type Project } from '@/data/portfolio'
import { ExternalLink } from 'lucide-react'
import { GitHubIcon } from '@/components/icons'

function ProjectLinks({ project }: { project: Project }) {
  if (!project.link && !project.github) return null

  return (
    <div className="flex items-center gap-4 pt-1">
      {project.link && (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80"
        >
          Visit site <ExternalLink size={13} />
        </a>
      )}
      {project.github && (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          Source <GitHubIcon size={13} />
        </a>
      )}
    </div>
  )
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <span
          key={tag}
          className="text-[10px] px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground border border-border"
        >
          {tag}
        </span>
      ))}
    </div>
  )
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard className="h-full p-6 sm:p-7 flex flex-col">
      {project.badge && (
        <span className="inline-block w-fit text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/15 mb-3">
          {project.badge}
        </span>
      )}
      <h3 className="text-lg font-semibold text-foreground mb-2">{project.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-5 font-light flex-1">
        {project.description}
      </p>
      <div className="space-y-4 mt-auto">
        <TagList tags={project.tags} />
        <ProjectLinks project={project} />
      </div>
    </SpotlightCard>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 md:py-24 px-5 sm:px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="Projects" title="Selected work" />

        <div className="grid md:grid-cols-2 auto-rows-fr gap-6">
          {projects.map((project, index) => (
            <FadeContent
              key={project.id}
              blur
              duration={700}
              delay={80 + index * 80}
            >
              <ProjectCard project={project} />
            </FadeContent>
          ))}
        </div>
      </div>
    </section>
  )
}
