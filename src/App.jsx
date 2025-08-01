import './App.css'
import Header from "./components/Header"
import Navbar from "./components/Navbar"
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Project from './pages/Project'
import Skills from './pages/Skills'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <Header />
      <Navbar />
      <Home />
      <About />
      <Contact />
      <Project />
      <Skills />
      <Footer />
    </>
  )
}

export default App
