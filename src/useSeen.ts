import { useEffect, useRef, useState } from 'react'

// Tells you the first time an element scrolls into view.
export function useSeen<T extends Element>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setSeen(true)
        watcher.disconnect()
      },
      { threshold: 0.15 },
    )
    watcher.observe(ref.current!)
    return () => watcher.disconnect()
  }, [])

  return { ref, seen }
}
