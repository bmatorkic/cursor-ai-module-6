import { useEffect, useState, type ReactNode } from 'react'

/**
 * Standalone Exercise 8 styled `dark:` using OS `prefers-color-scheme` on `body`.
 * The combined app uses class-based `dark:` on `<html>` for other exercises; this
 * wrapper applies `.dark` when the OS prefers dark so the feed subtree matches the original.
 */
export function ExerciseOsDarkScope({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const [osDark, setOsDark] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-color-scheme: dark)').matches : false,
  )

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = () => setOsDark(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return <div className={[osDark ? 'dark' : '', className].filter(Boolean).join(' ')}>{children}</div>
}
