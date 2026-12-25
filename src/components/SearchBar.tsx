import { useRef, useState, type FormEvent } from 'react'
import { useTyping } from '../useTyping'
import { Search } from './icons'

// Words people might type, and the section each one leads to.
const places: [RegExp, string][] = [
  [/work|job|intern|experience|shake|tva|navis|lab/, 'experience'],
  [/made|make|build|built|project|krill|learnflow|app|game/, 'projects'],
  [/contact|reach|email|hire|linkedin|github|talk/, 'contact'],
  [/who|about|srikar|bio/, 'about'],
]

type Props = { text: string; delay: number }

// The words that type themselves out inside the bar.
function Typed({ text, delay }: Props) {
  const typed = useTyping(text, true, delay)
  return (
    <span className="typed" aria-hidden="true">
      {typed}
      <i className="cursor" />
    </span>
  )
}

export default function SearchBar({ text, delay }: Props) {
  const [value, setValue] = useState('')
  const [lost, setLost] = useState(false)
  const input = useRef<HTMLInputElement>(null)

  function search(event: FormEvent) {
    event.preventDefault()
    const words = value.trim().toLowerCase()
    if (!words) return
    const match = places.find(([pattern]) => pattern.test(words))
    if (match) {
      input.current?.blur()
      document.getElementById(match[1])?.scrollIntoView()
    }
    setLost(!match)
    setValue('')
  }

  return (
    <form className="search" onSubmit={search}>
      <Search />
      <input
        ref={input}
        aria-label="Search this site"
        autoComplete="off"
        placeholder={lost ? 'try work, projects, or contact' : text}
        value={value}
        onChange={(event) => setValue(event.target.value)}
      />
      {!value && <Typed key={text} text={text} delay={delay} />}
    </form>
  )
}
