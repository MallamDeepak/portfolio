import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Terminal as TerminalIcon, Layout, Menu, X } from 'lucide-react'
import api from './api'
import Home from './pages/Home'
import Terminal from './terminal/Terminal'

export default function App() {
  const [profile, setProfile] = useState(null)
  const [projects, setProjects] = useState([])
  const [skills, setSkills] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [view, setView] = useState(() => localStorage.getItem('portfolio-view') || 'normal')
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  // Handle view changes with loading state
  const handleViewChange = (newView) => {
    setIsLoading(true)
    // Small delay to ensure loading state is rendered before view change
    setTimeout(() => {
      setView(newView)
    }, 50)
  }

  useEffect(() => {
    localStorage.setItem('portfolio-view', view)
  }, [view])

  useEffect(() => {
    if (!isLoading) return
    const timer = setTimeout(() => setIsLoading(false), 600)
    return () => clearTimeout(timer)
  }, [isLoading])

  useEffect(() => {
    const base = import.meta.env.BASE_URL
    const loadData = async () => {
      try {
        const [profRes, projRes, skRes] = await Promise.all([
          api.get(`${base}data/profile.json`),
          api.get(`${base}data/projects.json`),
          api.get(`${base}data/skills.json`)
        ])
        setProfile(profRes.data)
        setProjects(projRes.data)
        setSkills(skRes.data)
      } catch (err) {
        console.error('Failed to load portfolio data:', err)
      } finally {
        // Extra delay for that "smooth" feeling
        setTimeout(() => setIsLoading(false), 800)
      }
    }
    loadData()
  }, [])

  // Reset scroll to top when switching views
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [view])

  useEffect(() => {
    if (view !== 'normal') {
      setActiveSection('')
      return
    }

    let observer
    const timeout = setTimeout(() => {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id)
            }
          })
        },
        {
          // Use more generous margins to detect the section currently in center/top of view
          threshold: 0.1,
          rootMargin: '-20% 0px -60% 0px'
        }
      )

      const sections = document.querySelectorAll('section[id]')
      sections.forEach((section) => observer.observe(section))
    }, 400) // Longer delay to allow Home component to fully mount and animate in

    return () => {
      clearTimeout(timeout)
      if (observer) observer.disconnect()
    }
  }, [view, profile])

  const name = profile?.name || 'Deepak'

  const navLinks = [
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Education', href: '#education', id: 'education' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Projects', href: '#projects', id: 'projects' },
    { name: 'Skills', href: '#skills', id: 'skills' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ]

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      {!isLoading && (
        <header className="fixed top-0 left-0 w-full z-[100] glass-card !border-x-0 !border-t-0 !rounded-none backdrop-blur-md">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <motion.a
              href="#top"
              onClick={(e) => {
                if (view === 'terminal') {
                  e.preventDefault()
                  handleViewChange('normal')
                }
              }}
              className="flex flex-col leading-none group"
              whileHover={{ scale: 1.02 }}
            >
              <span className="text-2xl font-black tracking-tighter text-emerald-400 group-hover:text-emerald-300 transition-colors">
                PORTFOLIO
              </span>
              <span className="text-[10px] font-bold tracking-[0.25em] text-slate-500 uppercase mt-1">
                Full Stack Developer
              </span>
            </motion.a>

            <div className="hidden md:flex items-center gap-8">
              {view === 'normal' && (
                <nav className="flex items-center gap-6">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              )}

              <button
                onClick={() => handleViewChange(view === 'normal' ? 'terminal' : 'normal')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-emerald-500/10 hover:border-emerald-500/30 transition-all text-sm font-bold"
              >
                {view === 'normal' ? (
                  <><TerminalIcon className="w-4 h-4 text-emerald-400" /> Terminal Mode</>
                ) : (
                  <><Layout className="w-4 h-4 text-indigo-400" /> Normal Mode</>
                )}
              </button>
            </div>

            <button className="md:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden border-t border-white/10 bg-[#020617]/95"
              >
                <nav className="flex flex-col p-6 gap-4 text-center">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`text-lg font-medium transition-colors ${activeSection === link.id ? 'text-emerald-400' : 'text-slate-400 hover:text-emerald-400'}`}
                    >
                      {link.name}
                    </a>
                  ))}
                  <button
                    onClick={() => {
                      handleViewChange(view === 'normal' ? 'terminal' : 'normal');
                      setIsMenuOpen(false);
                    }}
                    className="mt-4 px-6 py-3 rounded-xl bg-emerald-500 text-white font-bold"
                  >
                    {view === 'normal' ? 'Switch to Terminal' : 'Switch to Normal'}
                  </button>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
      )}

      <main className={`${view === 'terminal' ? 'h-[calc(100vh-80px)] overflow-hidden' : ''} pt-20 relative`}>
        <AnimatePresence mode="wait">
          {isLoading ? (
            <motion.div
              key="loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] bg-[#020617] flex flex-col items-center justify-center gap-6"
            >
              <div className="relative">
                <div className="w-20 h-20 border-4 border-emerald-500/20 rounded-full border-t-emerald-500 animate-spin" />
                <TerminalIcon className="w-8 h-8 text-emerald-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-emerald-400 font-bold tracking-[0.2em] uppercase text-sm animate-pulse"
              >
                Initializing OS...
              </motion.div>
            </motion.div>
          ) : view === 'normal' ? (
            <motion.div
              key="normal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Home profile={profile} projects={projects} skills={skills} setView={handleViewChange} />
            </motion.div>
          ) : (
            <motion.div
              key="terminal"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="h-full container mx-auto px-4 md:px-6 pt-8 pb-8"
            >
              <Terminal profile={profile} setView={handleViewChange} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
