import { useState, useEffect } from 'react'

/**
 * Returns a debounced version of `value` that only updates
 * after the specified `delay` ms of inactivity.
 */
export default function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value)

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timer)
  }, [value, delay])

  return debounced
}
