import { useEffect, useState } from 'react'

const storageKey = 'theme' // 'light' | 'dark'

export default function ThemeToggle(){
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem(storageKey) || 'light'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem(storageKey, theme)
  }, [theme])

  return (
    <button className="btn" onClick={() => setTheme(t => (t === 'light' ? 'dark' : 'light'))}>
      {theme === 'light' ? '🌙 Sombre' : '☀️ Clair'}
    </button>
  )
}
