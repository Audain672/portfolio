"use client"
import { motion } from 'framer-motion'
import { fadeInUp } from './motionVariants'

const stacks = {
  backend: [
    { name: 'Python', hint: 'FastAPI, Django' },
    { name: 'Java', hint: 'Spring Boot' },
    { name: 'PostgreSQL', hint: 'Relational DB' },
    { name: 'Docker', hint: 'Containers' },
  ],
  ai: [
    { name: 'TensorFlow', hint: 'Deep Learning' },
    { name: 'PyTorch', hint: 'Research' },
    { name: 'scikit-learn', hint: 'Classical ML' },
    { name: 'Data', hint: 'Pandas / NumPy' },
  ],
}

export default function TechStack(){
  return (
    <section id="stack" className="mt-12">
      <motion.h2 initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} className="text-xl font-semibold">Tech Stack</motion.h2>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <motion.div initial="hidden" whileInView="visible" viewport={{once:true}} variants={fadeInUp} className="glass p-4 rounded-xl">
          <h3 className="font-mono text-sm">Backend / Engineering</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-200">
            {stacks.backend.map(s=> (
              <li key={s.name} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-md bg-white/3 flex items-center justify-center text-sm">{s.name[0]}</div>
                  <div>
                    <div className="text-sm">{s.name}</div>
                    <div className="text-xs text-gray-400">{s.hint}</div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial="hidden" whileInView="visible" viewport={{once:true}} variants={fadeInUp} className="glass p-4 rounded-xl">
          <h3 className="font-mono text-sm">AI / Data Science</h3>
          <ul className="mt-3 space-y-2 text-sm text-gray-200">
            {stacks.ai.map(s=> (
              <li key={s.name} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-white/3 flex items-center justify-center text-sm">{s.name[0]}</div>
                <div>
                  <div className="text-sm">{s.name}</div>
                  <div className="text-xs text-gray-400">{s.hint}</div>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
