import About from '../components/About'
import Achievements from '../components/Achievements'
import Blog from '../components/Blog'
import Contact from '../components/Contact'
import Experience from '../components/Experience'
import FunFacts from '../components/FunFacts'
import Header from '../components/Header'
import Hero from '../components/Hero'
import Projects from '../components/Projects'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Achievements />
        <Blog />
        <FunFacts />
      </main>
      <Contact />
    </>
  )
}
