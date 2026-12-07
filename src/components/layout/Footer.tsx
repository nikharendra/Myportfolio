import { site } from '../../data/site'
import Container from '../ui/Container'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container>
        <div className="flex flex-col gap-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}
          </p>
          <ul className="flex gap-6">
            {site.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-gold"
                >
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              <a href={`mailto:${site.email}`} className="transition hover:text-gold">
                Email
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  )
}
