import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { revealProps } from '../../lib/motion'

type RevealProps = {
  children: ReactNode
  delay?: number
  className?: string
}

export default function Reveal({ children, delay = 0, className }: RevealProps) {
  return (
    <motion.div {...revealProps(delay)} className={className}>
      {children}
    </motion.div>
  )
}