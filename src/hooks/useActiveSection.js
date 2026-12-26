import { useEffect, useState } from 'react'
import { sections } from '../data/profile'

export function useActiveSection() {
  const [active, setActive] = useState(sections[0])
  useEffect(() => {
    const elements = sections.map((id) => document.getElementById(id)).filter(Boolean)
    function update() {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const current = elements.findLast(
        (el) => el.getBoundingClientRect().top <= window.innerHeight * 0.32,
      )
      setActive(atBottom ? sections.at(-1) : current?.id || sections[0])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])
  return active
}
