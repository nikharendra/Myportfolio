import { motion } from 'motion/react'
import { useEffect } from 'react'
import type { ReactNode } from 'react'
import { Link, useParams } from 'react-router-dom'
import FlowDiagram from '../components/FlowDiagram'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import { caseStudies } from '../data/caseStudies'
import { projects } from '../data/projects'
import { revealProps } from '../lib/motion'
import NotFound from './NotFound'

function Block({ label, children }: { label: string; children: ReactNode }) {
  return (
    <motion.section
      {...revealProps()}
      className="grid gap-4 border-t border-line py-12 md:grid-cols-[200px_1fr] md:gap-10"
    >
      <h2 className="font-mono text-xs text-gold">{label}</h2>
      <div>{children}</div>
    </motion.section>
  )
}

function DashList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed">
          <span className="text-gold" aria-hidden="true">
            &ndash;
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export default function CaseStudy() {
  const { slug } = useParams()
  const study = caseStudies.find((c) => c.slug === slug)
  const project = projects.find((p) => p.slug === slug)
  const next = caseStudies.find((c) => c.slug !== slug)

  useEffect(() => {
    if (!study) return
    const previous = document.title
    document.title = `${study.title} | Harendra Singh Yadav`
    return () => {
      document.title = previous
    }
  }, [study])

  if (!study || !project) return <NotFound />

  return (
    <Container>
      <article className="py-16">
        <Link to="/#work" className="font-mono text-xs text-muted transition hover:text-gold">
          &larr; All work
        </Link>

        <motion.header {...revealProps()} className="pb-14 pt-8">
          <p className="font-mono text-xs text-gold">Case study</p>
          <h1 className="mt-4 font-display text-5xl sm:text-6xl">{study.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{study.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {project.live && (
              <Button href={project.live} external>
                Live demo
              </Button>
            )}
            {project.github && (
              <Button href={project.github} variant="outline" external>
                GitHub
              </Button>
            )}
          </div>
        </motion.header>

        <Block label="Role and stack">
          <p className="leading-relaxed text-muted">{study.role}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
              >
                {tech}
              </li>
            ))}
          </ul>
        </Block>

        <Block label="Problem">
          <p className="max-w-2xl leading-relaxed text-muted">{study.problem}</p>
        </Block>

        <Block label="Architecture">
          <FlowDiagram steps={study.flow} />
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted">{study.flowCaption}</p>
        </Block>

        <Block label="Key decisions">
          <div className="space-y-8">
            {study.decisions.map((d) => (
              <div key={d.title}>
                <h3 className="font-display text-2xl">{d.title}</h3>
                <p className="mt-2 max-w-2xl leading-relaxed text-muted">{d.body}</p>
              </div>
            ))}
          </div>
        </Block>

        <Block label="Hardest part">
          <p className="max-w-2xl leading-relaxed text-muted">{study.hardest}</p>
        </Block>

        <Block label="Testing">
          <DashList items={study.testing} />
        </Block>

        <Block label="Screens">
          <div className="grid gap-6 sm:grid-cols-2">
            {study.screens.map((s) => (
              <figure key={s.caption}>
                <div className="aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface">
                  {s.src ? (
                    <img
                      src={s.src}
                      alt={s.caption}
                      loading="lazy"
                      className="size-full object-cover object-top"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center font-mono text-xs text-muted">
                      Screenshot coming soon
                    </div>
                  )}
                </div>
                <figcaption className="mt-3 text-sm text-muted">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        </Block>

        <Block label="Next steps">
          <DashList items={study.next} />
        </Block>

        {next && (
          <div className="border-t border-line pt-10">
            <p className="font-mono text-xs text-muted">Next case study</p>
            <Link
              to={`/work/${next.slug}`}
              className="mt-2 inline-block font-display text-3xl transition hover:text-gold"
            >
              {next.title} &rarr;
            </Link>
          </div>
        )}
      </article>
    </Container>
  )
}