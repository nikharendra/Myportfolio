import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { ease, revealProps } from '../../lib/motion'
import Container from './Container'

type SectionProps = {
  id: string
  label: string
  children: ReactNode
}

export default function Section({ id, label, children }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 border-t border-line py-20">
      <Container>
        <motion.div {...revealProps()} className="mb-10 flex items-center gap-4">
          <p className="font-mono text-xs text-gold">{label}</p>
          <motion.span
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease, delay: 0.2 }}
            className="h-px flex-1 origin-left bg-linear-to-r from-gold/60 to-transparent"
          />
        </motion.div>
        {children}
      </Container>
    </section>
  )
}