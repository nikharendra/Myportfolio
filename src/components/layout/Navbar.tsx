import { useState } from 'react'
import { Link } from 'react-router-dom'
import { site } from '../../data/site'
import { useActiveSection } from '../../hooks/useActiveSection'
import Container from '../ui/Container'

const sectionIds = ['top', ...site.nav.map((item) => item.to.split('#')[1])]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(sectionIds)
  const close = () => setOpen(false)

  const linkClass = (to: string) => {
    const isActive = active === to.split('#')[1]
    return `transition hover:text-gold ${isActive ? 'text-gold' : ''}`
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between">
          <Link to="/" onClick={close} className="font-display text-xl">
            {site.name}
          </Link>

          <nav className="hidden items-center gap-8 text-sm text-muted md:flex">
            {site.nav.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                aria-current={active === item.to.split('#')[1] ? 'location' : undefined}
                className={linkClass(item.to)}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.resume}
              download
              className="rounded-md border border-gold px-4 py-1.5 text-gold transition hover:bg-gold hover:text-bg"
            >
              Resume
            </a>
          </nav>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="text-sm text-muted md:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>

        {open && (
          <nav className="flex flex-col gap-4 pb-6 text-muted md:hidden">
            {site.nav.map((item) => (
              <Link key={item.label} to={item.to} onClick={close} className={linkClass(item.to)}>
                {item.label}
              </Link>
            ))}
            <a href={site.resume} download className="text-gold">
              Resume
            </a>
          </nav>
        )}
      </Container>
    </header>
  )
}