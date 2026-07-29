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

function FeaturedProject({ project }: { project: Project }) {
  return (
    <SpotlightCard className="p-0 overflow-hidden">
      <div className="grid lg:grid-cols-2">
        <a
          href={project.link ?? undefined}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block aspect-[16/10] lg:aspect-auto lg:min-h-[320px] overflow-hidden border-b lg:border-b-0 lg:border-r border-border bg-muted/40"
        >
          {project.image && (
            <img
              src={project.image}
              alt={project.imageAlt ?? project.title}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              loading="lazy"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </a>

        <div className="p-6 sm:p-8 flex flex-col">
          <div className="flex items-center gap-2 mb-3">
            {project.badge && (
              <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/15">
                {project.badge}
              </span>
            )}
          </div>

          <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-3">
            {project.title}
          </h3>

          <p className="text-sm text-muted-foreground leading-relaxed mb-4 font-light">
            {project.description}
          </p>

          {project.design && (
            <div className="mb-4">
              <p className="text-[10px] uppercase tracking-[0.25em] text-primary/70 mb-2">
                Design
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed font-light">
                {project.design}
              </p>
            </div>
          )}

          {project.highlights && (
            <ul className="space-y-1.5 mb-5">
              {project.highlights.map((item) => (
                <li
                  key={item}
                  className="text-sm text-muted-foreground flex gap-2 font-light"
                >
                  <span className="text-primary shrink-0">·</span>
                  {item}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-auto space-y-4">
            <TagList tags={project.tags} />
            <ProjectLinks project={project} />
          </div>
        </div>
      </div>
    </SpotlightCard>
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
  const featured = projects.find((p) => p.featured)
  const rest = projects.filter((p) => !p.featured)

  return (
    <section id="projects" className="py-20 md:py-24 px-5 sm:px-6 bg-muted/30">
      <div className="max-w-5xl mx-auto">
        <SectionHeader label="Projects" title="Selected work" />

        <div className="space-y-6">
          {featured && (
            <FadeContent blur duration={700} delay={80}>
              <FeaturedProject project={featured} />
            </FadeContent>
          )}

          {rest.length > 0 && (
            <div className="grid md:grid-cols-2 gap-6">
              {rest.map((project, index) => (
                <FadeContent
                  key={project.id}
                  blur
                  duration={700}
                  delay={160 + index * 80}
                >
                  <ProjectCard project={project} />
                </FadeContent>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
