
import { useEffect, useState } from 'react'

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('sharehere-theme') === 'dark'
  })

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    localStorage.setItem('sharehere-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const toggleTheme = () => {
    setDarkMode((currentMode) => !currentMode)
  }

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? 'bg-gray-950 text-white'
          : 'bg-white text-gray-900'
      }`}
    >
      {/* Navigation */}
      <nav className="flex items-center justify-between px-8 py-5">
        <h1 className="text-2xl font-bold tracking-tight">
          Share<span className="text-blue-600">Here</span>
        </h1>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className={`rounded-lg border p-2.5 transition ${
              darkMode
                ? 'border-gray-700 bg-gray-900 hover:bg-gray-800'
                : 'border-gray-200 bg-white hover:bg-gray-100'
            }`}
            aria-label="Toggle theme"
            title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          <button className="rounded-lg px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800">
            Join Room
          </button>

          <button className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700">
            Create Room
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex min-h-[80vh] flex-col items-center justify-center px-6 text-center">
        <span className="mb-6 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
          Simple. Fast. Private.
        </span>

        <h2 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
          Share anything.
          <br />
          <span className="text-blue-600">Anywhere.</span>
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-gray-500 dark:text-gray-400">
          Send files, text, code, and messages between devices.
          No accounts. No complicated setup. Just share.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <button className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700">
            Create a Room
          </button>

          <button className="rounded-xl border border-gray-200 px-8 py-4 font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800">
            Join a Room
          </button>
        </div>

        <p className="mt-8 text-sm text-gray-400">
          Works across devices, browsers, and networks.
        </p>
      </main>

      {/* Footer */}
      <footer
        className={`border-t px-8 py-6 ${
          darkMode ? 'border-gray-800' : 'border-gray-100'
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-sm text-gray-400 sm:flex-row">
          <p>© 2026 ShareHere. All rights reserved.</p>
          <p>Made for sharing, built for simplicity.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
