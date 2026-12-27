
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import RoomPreview from '../components/RoomPreview'
import Footer from '../components/Footer'

function Home({ darkMode, toggleTheme }) {
  return (
    <>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

      <Hero />

      <Features darkMode={darkMode} />

      <RoomPreview darkMode={darkMode} />

      <Footer darkMode={darkMode} />
    </>
  )
}

export default Home
