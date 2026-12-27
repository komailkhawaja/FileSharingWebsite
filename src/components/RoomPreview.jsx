
function RoomPreview({ darkMode }) {
  return (
    <section className={`px-6 py-24 ${darkMode ? 'bg-gray-950' : 'bg-white'}`}>
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            One room. Everything shared.
          </h2>

          <p className="mt-4 text-gray-500 dark:text-gray-400">
            A simple space where everyone can share and connect.
          </p>
        </div>

        {/* Room Preview */}
        <div className={`mx-auto max-w-4xl overflow-hidden rounded-2xl border shadow-xl ${
          darkMode
            ? 'border-gray-700 bg-gray-900'
            : 'border-gray-200 bg-white'
        }`}>

          {/* Room Header */}
          <div className={`flex flex-col justify-between gap-4 border-b p-5 sm:flex-row sm:items-center ${
            darkMode ? 'border-gray-700' : 'border-gray-100'
          }`}>
            <div>
              <h3 className="text-lg font-bold">My Sharing Room</h3>
              <p className="mt-1 text-sm text-gray-500">
                Room Code: <span className="font-semibold text-blue-600">SH-82K9</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>
              <span className="text-sm text-gray-500 dark:text-gray-400">
                3 Participants Online
              </span>
            </div>
          </div>

          {/* Room Content */}
          <div className="grid gap-6 p-5 md:grid-cols-2 md:p-8">

            {/* Shared Files */}
            <div>
              <h4 className="mb-4 font-semibold">Shared Files</h4>

              <div className={`mb-3 flex items-center gap-3 rounded-xl border p-4 ${
                darkMode ? 'border-gray-700 bg-gray-950' : 'border-gray-100 bg-gray-50'
              }`}>
                <span className="text-2xl">📄</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">Project_Report.pdf</p>
                  <p className="text-xs text-gray-500">2.4 MB</p>
                </div>
                <span className="text-xs text-blue-600">PDF</span>
              </div>

              <div className={`mb-3 flex items-center gap-3 rounded-xl border p-4 ${
                darkMode ? 'border-gray-700 bg-gray-950' : 'border-gray-100 bg-gray-50'
              }`}>
                <span className="text-2xl">🖼️</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">Team_Photo.png</p>
                  <p className="text-xs text-gray-500">1.8 MB</p>
                </div>
                <span className="text-xs text-blue-600">PNG</span>
              </div>

              <div className={`flex items-center gap-3 rounded-xl border p-4 ${
                darkMode ? 'border-gray-700 bg-gray-950' : 'border-gray-100 bg-gray-50'
              }`}>
                <span className="text-2xl">📝</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">Meeting_Notes.txt</p>
                  <p className="text-xs text-gray-500">4 KB</p>
                </div>
                <span className="text-xs text-blue-600">TXT</span>
              </div>
            </div>

            {/* Chat Preview */}
            <div>
              <h4 className="mb-4 font-semibold">Room Chat</h4>

              <div className={`min-h-[230px] rounded-xl border p-4 ${
                darkMode ? 'border-gray-700 bg-gray-950' : 'border-gray-100 bg-gray-50'
              }`}>
                <div className="mb-5">
                  <p className="mb-1 text-xs font-semibold text-blue-600">
                    Alex
                  </p>
                  <div className={`inline-block rounded-xl px-4 py-3 text-sm ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  }`}>
                    Hey everyone! 👋
                  </div>
                </div>

                <div className="mb-5 text-right">
                  <p className="mb-1 text-xs font-semibold text-green-600">
                    You
                  </p>
                  <div className="inline-block rounded-xl bg-blue-600 px-4 py-3 text-sm text-white">
                    Just shared the files!
                  </div>
                </div>

                <div>
                  <p className="mb-1 text-xs font-semibold text-purple-600">
                    Sam
                  </p>
                  <div className={`inline-block rounded-xl px-4 py-3 text-sm ${
                    darkMode ? 'bg-gray-800' : 'bg-white'
                  }`}>
                    Got them. Thanks!
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Room Footer */}
          <div className={`border-t px-5 py-4 text-center text-xs text-gray-500 ${
            darkMode ? 'border-gray-700' : 'border-gray-100'
          }`}>
            Preview only — actual room functionality will be connected later.
          </div>

        </div>
      </div>
    </section>
  )
}

export default RoomPreview
