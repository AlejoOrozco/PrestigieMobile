import { useEffect, useState } from 'react'

const COMPACT_QUERY = '(max-width: 900px), (pointer: coarse)'

function readCompactPlayback(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false
  }
  return window.matchMedia(COMPACT_QUERY).matches
}

export function useCompactPlayback(): boolean {
  const [isCompact, setIsCompact] = useState(readCompactPlayback)

  useEffect(() => {
    const mediaQuery = window.matchMedia(COMPACT_QUERY)
    const onChange = () => setIsCompact(mediaQuery.matches)
    mediaQuery.addEventListener('change', onChange)
    return () => mediaQuery.removeEventListener('change', onChange)
  }, [])

  return isCompact
}
