
function Navbar({ darkMode, toggleTheme }) {
  return (
    <nav className="flex items-center justify-between px-8 py-5">

      {/* Logo */}
      <div className="group flex cursor-pointer items-center gap-3">
        <img
          src="/favicon.svg"
          alt="ShareHere Logo"
          className="h-10 w-10 rounded-xl transition duration-300 group-hover:scale-110 group-hover:rotate-3"
        />

        <h1 className="text-xl font-semibold tracking-wide transition-colors duration-300 group-hover:text-blue-600">
          Share<span className="font-medium text-blue-600">Here</span>
        </h1>
      </div>

      {/* Navigation Actions */}
      <div className="flex items-center gap-3">

        {/* Theme Toggle */}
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

        {/* Join Room */}
        <button className="rounded-lg px-5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800">
          Join Room
        </button>

        {/* Create Room */}
        <button className="rounded-lg bg-blue-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-blue-700">
          Create Room
        </button>

      </div>
    </nav>
  )
}

export default Navbar
