"use client"
import { motion } from 'framer-motion'
import { fadeInUp } from './motionVariants'

export default function MathSection(){
  return (
    <section id="math" className="mt-8">
      <motion.div initial="hidden" whileInView="visible" viewport={{ once:true }} variants={fadeInUp} className="glass p-6 rounded-xl">
        <h2 className="font-mono text-lg">Math &amp; Logic</h2>
        <p className="mt-2 text-gray-300">Rigor and formal thinking — symbolic reasoning, model evaluation and mathematically grounded approaches to ML.</p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="glass p-4 rounded-md">
            <div className="text-cyan-400 text-2xl">∑</div>
            <p className="mt-2 text-sm">Probability & Statistics</p>
          </div>
          <div className="glass p-4 rounded-md">
            <div className="text-violet-400 text-2xl">∫</div>
            <p className="mt-2 text-sm">Optimization</p>
          </div>
          <div className="glass p-4 rounded-md">
            <div className="text-green-400 text-2xl">λ</div>
            <p className="mt-2 text-sm">Algorithms & Data Structures</p>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
