import type { ReactNode } from 'react'
import { useSeen } from '../useSeen'

type Props = { id: string; title: string; children: ReactNode }

export default function Section({ id, title, children }: Props) {
  const { ref, seen } = useSeen<HTMLElement>()
  return (
    <section id={id} ref={ref} className={seen ? 'seen' : ''}>
      <h2>{title}</h2>
      <div className="list">{children}</div>
    </section>
  )
}
