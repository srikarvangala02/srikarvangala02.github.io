import { useEffect, useState } from 'react'

const lessMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

// Text that has already been typed once shows up right away after that.
const finished = new Set<string>()

// Types out some text one letter at a time once `start` is true.
export function useTyping(text: string, start: boolean, delay: number) {
  const [count, setCount] = useState(() => (lessMotion() || finished.has(text) ? text.length : 0))

  useEffect(() => {
    if (count >= text.length) finished.add(text)
    if (!start || count >= text.length) return
    const timer = setTimeout(() => setCount(count + 1), count === 0 ? delay : 60)
    return () => clearTimeout(timer)
  }, [text, start, delay, count])

  return text.slice(0, count)
}
