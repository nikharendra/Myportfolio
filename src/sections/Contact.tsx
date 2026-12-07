import { useState } from 'react'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import Section from '../components/ui/Section'
import { site } from '../data/site'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Section id="contact" label="04 / Contact">
      <Reveal>
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <h2 className="font-display text-4xl leading-tight sm:text-6xl">
              Have a role or a project in mind?
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-muted">
              I&rsquo;m open to full-stack internships and entry-level roles. The quickest way to
              reach me is email.
            </p>
          </div>

          <div>
            <a
              href={`mailto:${site.email}`}
              className="block break-all font-display text-2xl text-gold underline decoration-line underline-offset-8 transition hover:decoration-gold sm:text-3xl"
            >
              {site.email}
            </a>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button href={`mailto:${site.email}?subject=Portfolio%20enquiry`}>
                Write an email
              </Button>
              <button
                type="button"
                onClick={copyEmail}
                className="rounded-md border border-gold px-5 py-2.5 text-sm font-medium text-gold transition hover:bg-gold hover:text-bg"
              >
                {copied ? 'Copied' : 'Copy email'}
              </button>
            </div>

            <p role="status" className="sr-only">
              {copied ? 'Email address copied' : ''}
            </p>
            <p className="mt-4 font-mono text-xs text-muted">Usually replies within 1 to 2 days</p>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}