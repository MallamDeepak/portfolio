import React from 'react'
import { Github, ExternalLink, Code2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function ProjectCard({ project }) {
  return (
    <motion.div
      className="glass-card rounded-2xl p-6 flex flex-col h-full"
      whileHover={{ y: -5 }}
    >
      <div className="flex justify-between items-start mb-4">
        <div className="p-3 bg-emerald-500/10 rounded-xl">
          <Code2 className="w-6 h-6 text-emerald-400" />
        </div>
        <div className="flex gap-2">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer" className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <Github className="w-5 h-5 text-slate-400 hover:text-white" />
            </a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer" className="p-2 hover:bg-white/5 rounded-lg transition-colors">
              <ExternalLink className="w-5 h-5 text-slate-400 hover:text-white" />
            </a>
          )}
        </div>
      </div>

      <h3 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-emerald-400 transition-colors">
        {project.title}
      </h3>

      <p className="text-slate-400 text-sm mb-6 flex-grow leading-relaxed">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tech?.map((t, i) => (
          <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-wider font-bold text-slate-300">
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  )
}
