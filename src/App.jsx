
import useTheme from './hooks/useTheme'
import Home from './pages/Home'

function App() {
  const { darkMode, toggleTheme } = useTheme()

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? 'bg-gray-950 text-white'
          : 'bg-white text-gray-900'
      }`}
    >
      <Home
        darkMode={darkMode}
        toggleTheme={toggleTheme}
      />
    </div>
  )
}

export default App
