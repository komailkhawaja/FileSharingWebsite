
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

  const features = [
    {
      icon: '📁',
      title: 'File Sharing',
      description:
        'Send documents, images, videos, and other files between devices with ease.',
    },
    {
      icon: '📝',
      title: 'Text Sharing',
      description:
        'Quickly share notes, links, and important text without sending files.',
    },
    {
      icon: '💻',
      title: 'Code Sharing',
      description:
        'Share code snippets with syntax highlighting and easy copy functionality.',
    },
    {
      icon: '💬',
      title: 'Live Chat',
      description:
        'Communicate with everyone in your room through real-time messaging.',
    },
  ]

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
      <main className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">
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

      {/* Features Section */}
      <section
        className={`px-6 py-24 ${
          darkMode ? 'bg-gray-900' : 'bg-gray-50'
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <div className="mb-14 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">
              Everything you need to share
            </h2>

            <p className="mt-4 text-gray-500 dark:text-gray-400">
              One room. Multiple ways to connect and share.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className={`rounded-2xl border p-7 transition duration-300 hover:-translate-y-2 hover:shadow-lg ${
                  darkMode
                    ? 'border-gray-800 bg-gray-950 hover:shadow-black/30'
                    : 'border-gray-100 bg-white hover:shadow-gray-200/70'
                }`}
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-2xl dark:bg-blue-950">
                  {feature.icon}
                </div>

                <h3 className="mb-3 text-xl font-semibold">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7 text-gray-500 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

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
