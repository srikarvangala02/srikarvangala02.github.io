import { links } from '../content'
import { useSeen } from '../useSeen'
import { useTyping } from '../useTyping'

export default function Contact() {
  const { ref, seen } = useSeen<HTMLElement>()
  const typed = useTyping('still searching?', seen, 350)

  return (
    <section id="contact" ref={ref} className={seen ? 'seen' : ''}>
      <h2 className="ending" aria-label="still searching?">
        <span aria-hidden="true">
          {typed}
          <i className="cursor" />
        </span>
      </h2>
      <p>Just ask me.</p>
      <a className="email" href={`mailto:${links.email}`}>
        {links.email}
      </a>
      <div className="also">
        <a href={links.linkedin}>LinkedIn</a>
        <a href={links.github}>GitHub</a>
      </div>
    </section>
  )
}
