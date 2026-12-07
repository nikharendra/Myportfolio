import { Link } from 'react-router-dom'
import Container from '../components/ui/Container'

export default function NotFound() {
  return (
    <Container>
      <div className="py-32">
        <p className="font-mono text-xs text-gold">404</p>
        <h1 className="mt-4 font-display text-5xl">This page doesn&rsquo;t exist.</h1>
        <Link to="/" className="mt-8 inline-block text-muted transition hover:text-gold">
          Back to home
        </Link>
      </div>
    </Container>
  )
}
