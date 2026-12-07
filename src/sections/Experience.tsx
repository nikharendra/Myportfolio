import { motion } from 'motion/react'
import Section from '../components/ui/Section'
import { experience } from '../data/experience'
import { revealProps } from '../lib/motion'

export default function Experience() {
  return (
    <Section id="experience" label="02 / Experience">
      <div className="divide-y divide-line">
        {experience.map((role, i) => (
          <motion.article
            key={role.company}
            {...revealProps(i * 0.1)}
            className="grid gap-4 py-8 first:pt-0 last:pb-0 md:grid-cols-[200px_1fr] md:gap-10"
          >
            <div className="font-mono text-xs text-muted">
              <p>{role.period}</p>
              <p className="mt-1">{role.location}</p>
            </div>

            <div>
              <h3 className="font-display text-3xl">{role.title}</h3>
              <p className="mt-1 text-gold">{role.company}</p>

              <ul className="mt-4 space-y-2 text-muted">
                {role.bullets.map((b) => (
                  <li key={b} className="flex gap-3 leading-relaxed">
                    <span className="text-gold" aria-hidden="true">
                      &ndash;
                    </span>
                    <span>{b}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-2">
                {role.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </Section>
  )
}