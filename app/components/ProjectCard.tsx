"use client"
import { motion } from 'framer-motion'
import { hoverPop } from './motionVariants'

type Props = {
  title: string
  description: string
  tech: string
}

export default function ProjectCard({ title, description, tech }: Props){
  return (
    <motion.article initial="rest" whileHover="hover" animate="rest" variants={hoverPop} className="glass p-4 rounded-xl transition-shadow">
      <h4 className="font-semibold text-lg">{title}</h4>
      <p className="mt-2 text-sm text-gray-300">{description}</p>
      <div className="mt-4 text-xs text-gray-400">Stack: {tech}</div>
    </motion.article>
  )
}
