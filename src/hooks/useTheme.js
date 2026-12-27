
import { useEffect, useState } from 'react'

function useTheme() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('sharehere-theme') === 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)

    localStorage.setItem(
      'sharehere-theme',
      darkMode ? 'dark' : 'light'
    )
  }, [darkMode])

  const toggleTheme = () => {
    setDarkMode((currentMode) => !currentMode)
  }

  return { darkMode, toggleTheme }
}

export default useTheme
