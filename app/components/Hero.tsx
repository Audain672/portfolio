"use client"
import Typewriter from './Typewriter'
import { motion } from 'framer-motion'
import { fadeInUp } from './motionVariants'

export default function Hero(){
  return (
    <section id="about" className="pt-8 pb-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once:true }} custom={0.6} variants={fadeInUp}>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
            <Typewriter text={"Hello, I'm Audain."} />
          </h1>

          <p className="mt-4 text-gray-300 max-w-xl">
            <span className="gradient-violet">Architecting robust software</span> &amp; <span className="gradient-cyan">Engineering AI solutions</span>.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-gradient-to-r from-cyan-500 to-blue-400 text-black font-semibold">View Projects</a>
            <a href="#contact" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-white/10 text-white">Contact Me</a>
          </div>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once:true }} custom={0.9} variants={fadeInUp} className="glass p-6 rounded-xl">
          <h3 className="font-mono text-sm text-gray-300">Math & Logic</h3>
          <p className="mt-3 text-gray-300 text-sm">Solide base mathématique, algorithmes & raisonnement formel pour l'ingénierie logicielle et l'IA.</p>
          <ul className="mt-4 grid grid-cols-2 gap-3 text-sm text-gray-200">
            <li className="glass p-3 rounded-md">Linear Algebra</li>
            <li className="glass p-3 rounded-md">Probability</li>
            <li className="glass p-3 rounded-md">Optimization</li>
            <li className="glass p-3 rounded-md">Algorithms</li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
