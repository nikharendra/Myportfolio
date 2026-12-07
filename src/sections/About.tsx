import Section from '../components/ui/Section'
import { credentials, stack } from '../data/about'
import Reveal from '../components/ui/Reveal'

export default function About() {
  return (
    <Section id="about" label="03 / About">
       <Reveal>
      <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="max-w-xl space-y-4 text-lg leading-relaxed text-muted">
            <p>
              I&rsquo;m an MCA student at Pondicherry University who builds full-stack web
              applications with the MERN stack and Python.
            </p>
            <p>
              I like projects where the backend does real work: role-based access, automated
              testing, and integrations with AI APIs. I&rsquo;ve shipped two live applications and
              completed two internships, and I&rsquo;m looking for a full-stack role where I can
              keep learning from experienced engineers.
            </p>
          </div>

          <p className="mb-4 mt-14 font-mono text-xs text-gold">Stack</p>
          <dl className="divide-y divide-line border-y border-line">
            {stack.map((s) => (
              <div key={s.group} className="grid gap-1 py-3 sm:grid-cols-[170px_1fr] sm:gap-6">
                <dt className="font-mono text-xs text-muted">{s.group}</dt>
                <dd className="text-sm">{s.items.join(' \u00b7 ')}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <p className="mb-4 font-mono text-xs text-gold">Education and credentials</p>
          <ul className="divide-y divide-line border-y border-line">
            {credentials.map((c) => (
              <li key={c.title} className="py-4">
                <p>{c.title}</p>
                <p className="mt-1 text-sm text-muted">{c.detail}</p>
                <p className="mt-1 font-mono text-xs text-muted">{c.when}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
      </Reveal>
    </Section>
  )
}