import { motion } from 'motion/react'
import { Fragment } from 'react'
import Button from '../components/ui/Button'
import Container from '../components/ui/Container'
import CountUp from '../components/ui/CountUp'
import { site } from '../data/site'
import { ease, fadeUp, stagger } from '../lib/motion'
import ParticleField from '../components/ParticleField'

const headline = [
  { text: 'Full-stack' },
  { text: 'developer' },
  { text: 'building' },
  { text: 'SaaS', accent: true },
  { text: 'and' },
  { text: 'AI-powered' },
  { text: 'web' },
  { text: 'apps.' },
]

const wordReveal = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.85, ease } },
}

const proof = [
  { value: 2, suffix: '', label: 'Live deployed apps' },
  { value: 14, suffix: '', label: 'Automated tests in Referral Hire' },
  { value: 100, suffix: '+', label: 'LeetCode problems solved' },
]

const links = [...site.socials, { label: 'Email', href: `mailto:${site.email}` }]

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden py-24 lg:py-32">
            <ParticleField text="HSY" />
      <Container>
        <motion.div
          variants={stagger(0.12, 0.1)}
          initial="hidden"
          animate="show"
          className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:items-end"
        >
          <motion.div variants={stagger(0.1)}>
            <motion.p variants={fadeUp} className="font-mono text-xs text-muted">
              <span className="mr-2 inline-block size-2 animate-pulse rounded-full bg-crimson" />
              Puducherry, India &middot; Open to full-stack roles
            </motion.p>

            <motion.h1
              variants={stagger(0.07)}
              className="mt-6 font-display text-5xl leading-[1.05] sm:text-6xl lg:text-7xl"
            >
              {headline.map((word) => (
                <Fragment key={word.text}>
                  <span className="-mb-[0.15em] inline-block overflow-hidden pb-[0.15em] align-bottom">
                    <motion.span
                      variants={wordReveal}
                      className={`inline-block ${word.accent ? 'pr-[0.06em] italic text-gold' : ''}`}
                    >
                      {word.text}
                    </motion.span>
                  </span>{' '}
                </Fragment>
              ))}
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
            >
              MCA student at Pondicherry University. I build React and Node applications end to
              end, from multi-tenant APIs with role-based access to Gemini-powered features, and
              ship them live.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-3">
              <Button href="#work">View work</Button>
              <Button href={site.resume} variant="outline" download>
                Download CV
              </Button>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeUp} className="lg:border-l lg:border-line lg:pl-8">
            <p className="mb-3 font-mono text-xs text-muted">Elsewhere</p>
            <ul>
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith('http') ? '_blank' : undefined}
                    rel="noreferrer"
                    className="flex items-center justify-between py-2 text-muted transition hover:text-gold"
                  >
                    {l.label}
                    <span aria-hidden="true">&#8599;</span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>

        <div className="mt-16 grid grid-cols-3 gap-6 border-t border-line pt-8">
          {proof.map((p) => (
            <div key={p.label}>
              <p className="font-display text-4xl">
                <CountUp value={p.value} suffix={p.suffix} />
              </p>
              <p className="mt-1 text-xs text-muted">{p.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}