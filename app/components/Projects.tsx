"use client"
import ProjectCard from './ProjectCard'
import { motion } from 'framer-motion'
import { fadeInUp } from './motionVariants'

const projects = [
  {
    title: 'Quote Management System',
    description: 'A modern quotes platform built with React frontend and Laravel backend. Features auth, CRUD and rich editor.',
    tech: 'React, Laravel, MySQL',
  },
  {
    title: 'Predictive Analysis Model',
    description: 'An AI pipeline for time-series forecasting using TensorFlow and feature engineering to drive decisions.',
    tech: 'TensorFlow, Python, Docker',
  },
]

export default function Projects(){
  return (
    <section id="projects" className="mt-12">
      <motion.h2 initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} className="text-xl font-semibold">Projects</motion.h2>

      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {projects.map((p, i) => (
          <motion.div key={p.title} initial="hidden" whileInView="visible" viewport={{once:true}} custom={i+1} variants={fadeInUp}>
            <ProjectCard title={p.title} description={p.description} tech={p.tech} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
