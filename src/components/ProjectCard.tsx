import { Link } from 'react-router-dom'
import type { Project } from '../data/projects'

type ProjectCardProps = {
  project: Project
  reversed?: boolean
}

const linkClass = 'text-ink underline decoration-line underline-offset-4 transition hover:text-gold hover:decoration-gold'

export default function ProjectCard({ project, reversed = false }: ProjectCardProps) {
  const { title, tagline, description, outcome, stack, live, github, image, caseStudy } = project

  const media = (
    <div className="aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface transition group-hover:border-gold">
      {image ? (
        <img
          src={image}
          alt={`${title} screenshot`}
          loading="lazy"
          className="size-full object-cover object-top transition duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="flex size-full items-center justify-center font-mono text-xs text-muted">
          Screenshot coming soon
        </div>
      )}
    </div>
  )

  return (
    <article
      className={`grid items-center gap-8 md:gap-12 ${
        reversed ? 'md:grid-cols-[1fr_1.5fr]' : 'md:grid-cols-[1.5fr_1fr]'
      }`}
    >
      <div className={reversed ? 'md:order-2' : ''}>
        {live ? (
          <a href={live} target="_blank" rel="noreferrer" className="group block" aria-label={`Open ${title} live demo`}>
            {media}
          </a>
        ) : (
          <div className="group">{media}</div>
        )}
      </div>

      <div className={reversed ? 'md:order-1' : ''}>
        <h3 className="font-display text-4xl">{title}</h3>
        <p className="mt-1 text-gold">{tagline}</p>
        <p className="mt-4 leading-relaxed text-muted">{description}</p>
        <p className="mt-4 font-mono text-xs text-ink">{outcome}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {stack.map((tech) => (
            <li key={tech} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
          {caseStudy && (
            <Link to={caseStudy} className={linkClass}>
              Case study &rarr;
            </Link>
          )}
          {live && (
            <a href={live} target="_blank" rel="noreferrer" className={linkClass}>
              Live demo &#8599;
            </a>
          )}
          {github && (
            <a href={github} target="_blank" rel="noreferrer" className={linkClass}>
              GitHub &#8599;
            </a>
          )}
        </div>
      </div>
    </article>
  )
}