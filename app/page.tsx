import Hero from './components/Hero'
import MathSection from './components/MathSection'
import TechStack from './components/TechStack'
import Projects from './components/Projects'
import Footer from './components/Footer'

export default function Home(){
  return (
    <div className="pb-20">
      <Hero />
      <MathSection />
      <TechStack />
      <Projects />

      <section id="contact" className="mt-12">
        <div className="glass p-6 rounded-xl">
          <h3 className="font-mono text-sm">Contact</h3>
          <p className="mt-2 text-gray-300">I'm open to opportunities in software engineering and AI. <a href="mailto:audain@example.com" className="underline">audain@example.com</a></p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
