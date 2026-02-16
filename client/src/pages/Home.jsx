import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { User, GraduationCap, Briefcase, Code, Award, Lightbulb, Heart, Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react'
import api from '../api'
import ProjectCard from '../shared/ProjectCard'
import Hero from '../components/Hero'

const Section = ({ id, title, icon: Icon, children, delay = 0 }) => (
  <motion.section
    id={id}
    className="mt-32 px-4 scroll-mt-28"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
  >
    <div className="flex items-center gap-5 mb-12">
      <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 border border-emerald-500/10 shadow-[0_0_15px_rgba(16,185,129,0.05)]">
        <Icon className="w-7 h-7" />
      </div>
      <h2 className="section-title !mb-0 text-3xl md:text-4xl">{title}</h2>
    </div>
    {children}
  </motion.section>
)

export default function Home({ profile, projects = [], skills = [], setView }) {

  const name = profile?.name || 'Your Name'
  const about = profile?.about || ''
  const highlights = (profile?.highlights || []).filter(Boolean)

  const education = Array.isArray(profile?.education) ? profile.education : []
  const experience = Array.isArray(profile?.experience) ? profile.experience : []
  const certifications = Array.isArray(profile?.certifications) ? profile.certifications : []
  const workshops = Array.isArray(profile?.workshops) ? profile.workshops : []
  const interests = Array.isArray(profile?.interests) ? profile.interests : []

  return (
    <div id="top" className="pb-20">
      <Hero profile={profile} setView={setView} />

      <div className="max-w-6xl mx-auto">
        <Section id="about" title="About Me" icon={User}>
          <div className="glass-card rounded-2xl p-8">
            {about ? (
              <p className="text-slate-300 leading-relaxed text-lg">{about}</p>
            ) : (
              <p className="text-slate-500 italic text-lg">Add your about text in client/public/data/profile.json.</p>
            )}

            {highlights.length > 0 && (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
                {highlights.map((h, idx) => (
                  <div key={idx} className="flex gap-3 items-start text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 flex-shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Section>

        {education.length > 0 && (
          <Section id="education" title="Education" icon={GraduationCap}>
            <div className="grid gap-6">
              {education.map((e, idx) => (
                <div key={idx} className="glass-card rounded-2xl p-6">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-slate-100">{e.institution}</h3>
                      <p className="text-emerald-400 font-medium">{[e.degree, e.field].filter(Boolean).join(', ')}</p>
                    </div>
                    <div className="px-3 py-1 bg-white/5 rounded-full text-sm text-slate-400 border border-white/5">
                      {e.graduation}
                    </div>
                  </div>
                  <div className="flex gap-4 text-sm text-slate-400">
                    {e.location && <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{e.location}</span>}
                    {e.cgpa && <span className="flex items-center gap-1 font-bold text-emerald-400/80">CGPA: {e.cgpa}</span>}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {experience.length > 0 && (
          <Section id="experience" title="Experience" icon={Briefcase}>
            <div className="relative border-l-2 border-white/10 ml-4 pl-8 space-y-12">
              {experience.map((x, idx) => (
                <div key={idx} className="relative">
                  <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-emerald-500 border-4 border-[#020617]" />
                  <div className="glass-card rounded-2xl p-6">
                    <div className="flex flex-wrap justify-between items-start gap-4 mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-slate-100">{x.company}</h3>
                        <p className="text-emerald-400 font-medium">{x.role}</p>
                      </div>
                      <div className="px-4 py-1 bg-emerald-500/10 text-emerald-400 rounded-full text-sm font-bold border border-emerald-500/20">
                        {x.duration}
                      </div>
                    </div>
                    {Array.isArray(x.bullets) && x.bullets.length > 0 && (
                      <ul className="space-y-3">
                        {x.bullets.filter(Boolean).map((b, bIdx) => (
                          <li key={bIdx} className="flex gap-3 text-slate-300">
                            <span className="text-emerald-400 mt-1">•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        <Section id="projects" title="Featured Projects" icon={Code}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map(p => <ProjectCard key={p.id || p._id} project={p} />)}
          </div>
        </Section>

        <Section id="skills" title="Skills & Expertise" icon={Lightbulb}>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.length === 0 ? (
              <p className="text-slate-500 italic col-span-full">Add your skills in client/public/data/skills.json.</p>
            ) : (
              skills.map((s) => (
                <div key={s.name} className="glass-card rounded-2xl p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="font-bold text-slate-100">{s.name}</div>
                    {typeof s.level === 'number' && <div className="text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded">{s.level}%</div>}
                  </div>
                  {typeof s.level === 'number' && (
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${Math.max(0, Math.min(100, s.level))}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500"
                      />
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </Section>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {(certifications.length > 0 || workshops.length > 0) && (
            <Section id="certificates" title="Recognition" icon={Award}>
              <div className="glass-card rounded-2xl p-8 space-y-8">
                {certifications.length > 0 && (
                  <div>
                    <h4 className="text-slate-100 font-bold mb-4 flex items-center gap-2">
                      Certifications
                    </h4>
                    <ul className="space-y-3">
                      {certifications.filter(Boolean).map((c, idx) => (
                        <li key={idx} className="group flex gap-3 text-slate-400 hover:text-slate-200 transition-colors">
                          <span className="text-emerald-400 mt-1">•</span>
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {workshops.length > 0 && (
                  <div>
                    <h4 className="text-slate-100 font-bold mb-4 flex items-center gap-2">
                      Workshops
                    </h4>
                    <ul className="space-y-3">
                      {workshops.filter(Boolean).map((w, idx) => (
                        <li key={idx} className="group flex gap-3 text-slate-400 hover:text-slate-200 transition-colors">
                          <span className="text-indigo-400 mt-1">•</span>
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </Section>
          )}

          {interests.length > 0 && (
            <Section id="interests" title="Interests" icon={Heart}>
              <div className="glass-card rounded-2xl p-8">
                <div className="flex flex-wrap gap-3">
                  {interests.filter(Boolean).map((i, idx) => (
                    <span key={idx} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-slate-300 hover:border-emerald-500/30 transition-colors">
                      {i}
                    </span>
                  ))}
                </div>
              </div>
            </Section>
          )}
        </div>

        <Section id="contact" title="Get In Touch" icon={Mail}>
          <div className="glass-card rounded-3xl p-8 md:p-12 text-center overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
              <Mail className="w-64 h-64 -rotate-12" />
            </div>

            <h3 className="text-xl font-bold text-white mb-4">Let's work together!</h3>
            <p className="text-slate-400 max-w-lg mx-auto mb-10">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {profile?.contact?.email && (
                <a href={`mailto:${profile.contact.email}`} className="flex flex-col items-center p-6 glass-card rounded-2xl group">
                  <div className="p-3 bg-emerald-500/10 rounded-xl mb-4 text-emerald-400 group-hover:scale-110 transition-transform">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div className="text-xs text-slate-500 font-bold uppercase mb-1">Email</div>
                  <div className="text-xs text-slate-200 break-all">{profile.contact.email}</div>
                </a>
              )}
              {profile?.contact?.phone && (
                <a href={`tel:${profile.contact.phone}`} className="flex flex-col items-center p-6 glass-card rounded-2xl group">
                  <div className="p-3 bg-indigo-500/10 rounded-xl mb-4 text-indigo-400 group-hover:scale-110 transition-transform">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div className="text-xs text-slate-500 font-bold uppercase mb-1">Phone</div>
                  <div className="text-sm text-slate-200">{profile.contact.phone}</div>
                </a>
              )}
              {profile?.contact?.github && (
                <a href={profile.contact.github} target="_blank" rel="noreferrer" className="flex flex-col items-center p-6 glass-card rounded-2xl group">
                  <div className="p-3 bg-white/5 rounded-xl mb-4 text-slate-300 group-hover:scale-110 transition-transform">
                    <Github className="w-6 h-6" />
                  </div>
                  <div className="text-xs text-slate-500 font-bold uppercase mb-1">GitHub</div>
                  <div className="text-sm text-slate-200">@deepak</div>
                </a>
              )}
              {profile?.contact?.linkedin && (
                <a href={profile.contact.linkedin} target="_blank" rel="noreferrer" className="flex flex-col items-center p-6 glass-card rounded-2xl group">
                  <div className="p-3 bg-blue-500/10 rounded-xl mb-4 text-blue-400 group-hover:scale-110 transition-transform">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <div className="text-xs text-slate-500 font-bold uppercase mb-1">LinkedIn</div>
                  <div className="text-sm text-slate-200">Professional</div>
                </a>
              )}
            </div>
          </div>
        </Section>

      </div>
    </div>
  )
}
