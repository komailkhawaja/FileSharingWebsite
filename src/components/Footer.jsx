
function Footer({ darkMode }) {
  return (
    <footer
      className={`border-t px-8 py-6 ${
        darkMode ? 'border-gray-800' : 'border-gray-100'
      }`}
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-sm text-gray-400 sm:flex-row">

        {/* Copyright */}
        <p>
          © 2026 ShareHere. All rights reserved.
        </p>

        {/* Footer Tagline */}
        <p>
          Made for sharing, built for simplicity.
        </p>

      </div>
    </footer>
  )
}

export default Footer
