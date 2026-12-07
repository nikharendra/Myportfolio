import type { ReactNode } from 'react'

type ButtonProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'outline'
  download?: boolean
  external?: boolean
}

const styles = {
  primary: 'bg-crimson text-white hover:bg-crimson-hover',
  outline: 'border border-gold text-gold hover:bg-gold hover:text-bg',
}

export default function Button({
  href,
  children,
  variant = 'primary',
  download,
  external,
}: ButtonProps) {
  return (
    <a
      href={href}
      download={download}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      className={`inline-block rounded-md px-5 py-2.5 text-sm font-medium transition ${styles[variant]}`}
    >
      {children}
    </a>
  )
}