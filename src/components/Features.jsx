
function Features({ darkMode }) {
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
    <section
      className={`px-6 py-24 ${
        darkMode ? 'bg-gray-900' : 'bg-gray-50'
      }`}
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            Everything you need to share
          </h2>

          <p className="mt-4 text-gray-500 dark:text-gray-400">
            One room. Multiple ways to connect and share.
          </p>
        </div>

        {/* Feature Cards */}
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
  )
}

export default Features
