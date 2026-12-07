import { Fragment } from 'react'
import type { FlowStep } from '../data/caseStudies'

export default function FlowDiagram({ steps }: { steps: FlowStep[] }) {
  return (
    <ol className="flex flex-col items-stretch gap-2 md:flex-row md:items-center">
      {steps.map((step, i) => (
        <Fragment key={step.label}>
          {i > 0 && (
            <li role="presentation" aria-hidden="true" className="self-center text-gold">
              <span className="md:hidden">&darr;</span>
              <span className="hidden md:inline">&rarr;</span>
            </li>
          )}
          <li className="rounded-lg border border-line-strong bg-surface px-4 py-3 md:flex-1">
            <p className="text-sm text-ink">{step.label}</p>
            {step.note && <p className="mt-1 font-mono text-xs text-muted">{step.note}</p>}
          </li>
        </Fragment>
      ))}
    </ol>
  )
}