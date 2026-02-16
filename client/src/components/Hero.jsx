import React, { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowRight, ExternalLink, Terminal } from 'lucide-react'
import CodeBackground from './CodeBackground'

export default function Hero({ profile, setView }) {
  const name = profile?.name || 'Your Name'
  const title = profile?.title || 'Full Stack Developer'
  const tagline = profile?.tagline || 'Crafting Dynamic Web Experiences'
  const profileImage = profile?.profileImage ? `${import.meta.env.BASE_URL}${profile.profileImage}` : null

  const typewriterText = useMemo(() => (title || '').trim(), [title])
  const [typedTitle, setTypedTitle] = useState(typewriterText)

  useEffect(() => {
    const text = typewriterText
    if (!text) {
      setTypedTitle('')
      return
    }

    setTypedTitle('')
    let index = 0
    const intervalId = window.setInterval(() => {
      index += 1
      setTypedTitle(text.slice(0, index))
      if (index >= text.length) window.clearInterval(intervalId)
    }, 55)

    return () => window.clearInterval(intervalId)
  }, [typewriterText])

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <CodeBackground>
        <div className="w-full h-full flex items-center pt-20">
          <div className="w-full max-w-[1440px] px-6 md:px-12 lg:px-20 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

              <motion.div
                className="lg:col-span-7"
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold tracking-wider mb-6">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  AVAILABLE FOR PROJECTS
                </div>

                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-4 text-white">
                  I'm <span className="text-emerald-400">{name}</span>
                </h1>

                <div className="text-2xl md:text-3xl font-medium text-slate-300 mb-6 h-12 flex items-center">
                  <span>{typedTitle}</span>
                  <span className="type-caret ml-1 text-emerald-400" aria-hidden="true">▋</span>
                </div>

                <p className="text-lg text-slate-400 max-w-xl mb-8 leading-relaxed">
                  {tagline}. Specialized in building high-performance, scalable web applications using the MERN stack and cloud technologies.
                </p>

                <div className="flex flex-wrap gap-4 mb-10">
                  <motion.a
                    href="#projects"
                    className="group flex items-center gap-2 px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl font-semibold transition-all shadow-lg shadow-emerald-500/20"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View My Work
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </motion.a>
                  <motion.a
                    href="#contact"
                    className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-semibold border border-white/10 transition-all"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Contact Me
                  </motion.a>
                </div>

                <div className="flex items-center gap-8">
                  <div className="flex items-center gap-6">
                    {profile?.contact?.github && (
                      <a href={profile.contact.github} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                        <Github className="w-6 h-6" />
                      </a>
                    )}
                    {profile?.contact?.linkedin && (
                      <a href={profile.contact.linkedin} target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
                        <Linkedin className="w-6 h-6" />
                      </a>
                    )}
                    {profile?.contact?.email && (
                      <a href={`mailto:${profile.contact.email}`} className="text-slate-400 hover:text-white transition-colors">
                        <Mail className="w-6 h-6" />
                      </a>
                    )}
                  </div>

                  <div className="h-4 w-[1px] bg-white/10 hidden md:block"></div>

                  <motion.button
                    onClick={() => setView('terminal')}
                    className="flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition-colors uppercase tracking-widest border border-emerald-500/20 px-3 py-1.5 rounded-lg bg-emerald-500/5 hover:bg-emerald-500/10"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Terminal className="w-4 h-4" />
                    Launch Terminal
                  </motion.button>
                </div>
              </motion.div>

              <motion.div
                className="lg:col-span-5 relative"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="relative z-10 w-full aspect-square max-w-[450px] mx-auto">
                  <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500/20 to-indigo-500/20 rounded-3xl blur-2xl animate-pulse"></div>
                  <div className="relative h-full w-full rounded-3xl border border-white/10 overflow-hidden glass-card p-4">
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt={name}
                        className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
                      />
                    ) : (
                      <div className="w-full h-full bg-slate-800/50 rounded-2xl flex items-center justify-center">
                        <span className="text-6xl font-bold text-slate-700">{name[0]}</span>
                      </div>
                    )}
                  </div>

                  {/* Floating Tech Badges */}
                  <motion.div
                    className="absolute -top-4 -right-4 p-4 glass-card rounded-2xl shadow-xl"
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="text-emerald-400 font-bold">MERN</div>
                  </motion.div>
                  <motion.div
                    className="absolute -bottom-4 -left-4 p-4 glass-card rounded-2xl shadow-xl"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="text-indigo-400 font-bold">AWS</div>
                  </motion.div>
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </CodeBackground>
    </section>
  )
}
