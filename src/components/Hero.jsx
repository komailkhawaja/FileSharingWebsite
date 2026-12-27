
function Hero() {
  return (
    <main className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">

      {/* Tagline */}
      <span className="mb-6 rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:bg-blue-950 dark:text-blue-300">
        Simple. Fast. Private.
      </span>

      {/* Main Heading */}
      <h2 className="max-w-3xl text-5xl font-bold leading-tight tracking-tight md:text-7xl">
        Share anything.
        <br />
        <span className="text-blue-600">Anywhere.</span>
      </h2>

      {/* Description */}
      <p className="mt-6 max-w-xl text-lg leading-8 text-gray-500 dark:text-gray-400">
        Send files, text, code, and messages between devices.
        No accounts. No complicated setup. Just share.
      </p>

      {/* Action Buttons */}
      <div className="mt-10 flex flex-col gap-4 sm:flex-row">
        <button className="rounded-xl bg-blue-600 px-8 py-4 font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700">
          Create a Room
        </button>

        <button className="rounded-xl border border-gray-200 px-8 py-4 font-semibold text-gray-700 transition hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800">
          Join a Room
        </button>
      </div>

      {/* Supporting Text */}
      <p className="mt-8 text-sm text-gray-400">
        Works across devices, browsers, and networks.
      </p>

    </main>
  )
}

export default Hero

