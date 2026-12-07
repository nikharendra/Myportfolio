import ProjectCard from '../components/ProjectCard'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import { projects } from '../data/projects'

export default function Work() {
  return (
    <Section id="work" label="01 / Selected work">
      <div className="space-y-24">
        {projects.map((project, i) => (
          <Reveal key={project.slug}>
            <ProjectCard project={project} reversed={i % 2 === 1} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}