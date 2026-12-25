import { useEffect, useRef, useState } from 'react'
import SearchBar from './SearchBar'

const sections = [
  { id: 'about', name: 'About', search: 'who is srikar' },
  { id: 'experience', name: 'Experience', search: 'srikar experience' },
  { id: 'projects', name: 'Projects', search: 'srikar projects' },
  { id: 'contact', name: 'Contact', search: 'srikar contact' },
]

// The search bar that follows you. It slides in once the big one on the
// landing page is out of view, and shows which section you're on.
export default function TopBar() {
  const [shown, setShown] = useState(false)
  const [current, setCurrent] = useState(sections[0])
  const clicked = useRef(false) // after a click, keep that link marked until you scroll yourself

  useEffect(() => {
    function update() {
      const bigBar = document.querySelector('#about .search')!
      setShown(bigBar.getBoundingClientRect().bottom < 0)

      if (clicked.current) return
      const atEnd = scrollY > 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4
      const reached = sections.filter(({ id }) => document.getElementById(id)!.getBoundingClientRect().top < innerHeight * 0.4)
      setCurrent((atEnd ? sections : reached).at(-1) ?? sections[0])
    }
    function release() {
      clicked.current = false
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    const byHand = ['wheel', 'touchmove', 'keydown', 'pointerdown']
    byHand.forEach((event) => addEventListener(event, release, { passive: true }))
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
      byHand.forEach((event) => removeEventListener(event, release))
    }
  }, [])

  return (
    <div className={shown ? 'topbar shown' : 'topbar'} inert={!shown}>
      <div className="page">
        <SearchBar text={current.search} delay={120} />
        <nav aria-label="Sections">
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              aria-current={section === current ? 'true' : undefined}
              onClick={() => {
                clicked.current = true
                setCurrent(section)
              }}
            >
              {section.name}
            </a>
          ))}
        </nav>
      </div>
    </div>
  )
}
