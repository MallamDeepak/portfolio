import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Terminal as TerminalIcon, Sparkles, Command } from 'lucide-react'
import api from '../api'

const FILES = ['profile.txt', 'projects.txt', 'skills.txt']

export default function Terminal({ profile = null, setView }) {
  const username = useMemo(() => {
    const raw = (profile?.name || 'user').trim()
    const first = raw.split(/\s+/)[0] || 'user'
    return first.toLowerCase()
  }, [profile?.name])

  const PROMPT = `${username}@portfolio:~$`
  const [lines, setLines] = useState([
    "Deepak OS [Version 1.0.42]",
    "(c) 2026 Deepak. All rights reserved.",
    "",
    "Welcome to the interactive terminal.",
    "Type 'help' to see available commands.",
    "",
  ])
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  const containerRef = useRef(null)
  const inputRef = useRef(null)
  const cacheRef = useRef({})

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [lines])

  const append = (text) => setLines((prev) => [...prev, text])

  function parseArgs(text) {
    const re = /(?:"([^"]+)")|(?:'([^']+)')|([^\s]+)/g
    const args = []
    let match
    while ((match = re.exec(text)) !== null) args.push(match[1] || match[2] || match[3])
    return args
  }

  async function loadTextFile(fileName) {
    if (cacheRef.current[fileName]) return cacheRef.current[fileName]
    const base = import.meta.env.BASE_URL
    const res = await api.get(`${base}data/${fileName}`, { responseType: 'text' })
    cacheRef.current[fileName] = res.data
    return res.data
  }

  async function handleCommand(cmdLine) {
    const raw = cmdLine.trim()
    if (!raw) return

    append(`${PROMPT} ${raw}`)

    try {
      const parsed = parseArgs(raw)
      const cmd = parsed[0]?.toLowerCase()
      const args = parsed.slice(1)

      if (cmd === 'help') {
        append('Available Commands:')
        append('  about               Show brief introduction')
        append('  education           Show education details')
        append('  experience          Show work history')
        append('  projects            List featured projects')
        append('  skills              Show technical skills')
        append('  contact             Show contact information')
        append('  ls                  List available files')
        append('  cat <file>           Display file contents')
        append('  python <file.py>     Execute a Python script')
        append('  javac <file.java>    Compile and run a Java file')
        append('  clear               Clear screen')
        append('  exit                Return to website')
        return
      }

      if (cmd === 'about') {
        append('ABOUT ME')
        append('--------')
        append(profile?.about || 'Professional Full Stack Developer passionate about cloud and AI.')
        return
      }

      if (cmd === 'education') {
        append('EDUCATION')
        append('---------')
        const edu = profile?.education || []
        edu.forEach(e => {
          append(`${e.degree} in ${e.field}`)
          append(`${e.institution} | ${e.graduation}`)
          append('')
        })
        return
      }

      if (cmd === 'experience') {
        append('EXPERIENCE')
        append('----------')
        const exp = profile?.experience || []
        exp.forEach(x => {
          append(`${x.role} @ ${x.company}`)
          append(`${x.duration}`)
          if (x.bullets) x.bullets.forEach(b => append(`  • ${b}`))
          append('')
        })
        return
      }

      if (cmd === 'projects') {
        append('FEATURED PROJECTS')
        append('-----------------')
        const base = import.meta.env.BASE_URL
        api.get(`${base}data/projects.json`).then(r => {
          r.data.forEach(p => {
            append(`[${p.title}]`)
            append(`Description: ${p.description}`)
            append(`Tech: ${p.tech?.join(', ')}`)
            append('')
          })
        }).catch(() => append('Failed to load projects.'))
        return
      }

      if (cmd === 'skills') {
        append('TECHNICAL SKILLS')
        append('----------------')
        const base = import.meta.env.BASE_URL
        api.get(`${base}data/skills.json`).then(r => {
          r.data.forEach(s => {
            append(`${s.category}: ${s.items?.join(', ')}`)
          })
        }).catch(() => append('Failed to load skills.'))
        return
      }

      if (cmd === 'contact') {
        append('CONTACT INFO')
        append('------------')
        append(`Email:    ${profile?.contact?.email}`)
        append(`LinkedIn: ${profile?.contact?.linkedin}`)
        append(`GitHub:   ${profile?.contact?.github}`)
        append(`Address:  ${profile?.contact?.address}`)
        return
      }

      if (cmd === 'exit') {
        if (setView) setView('normal')
        return
      }

      if (cmd === 'ls') {
        append('profile.py    projects.py    skills.py')
        append('profile.java  projects.java  skills.java')
        append('profile.txt   projects.txt   skills.txt')
        return
      }

      if (cmd === 'clear') {
        setLines([])
        return
      }

      if (cmd === 'whoami') {
        append(profile?.name || 'Deepak')
        return
      }

      if (cmd === 'linux') {
        append('Deepak-Distro 22.04.3 LTS (Kernel 5.15.0-generic)')
        append('System: x86_64 Linux')
        append('Uptime: 45 minutes')
        append('Memory: 8192MB / 16384MB')
        return
      }

      if (cmd === 'python') {
        const file = args[0]
        if (!file) {
          append('usage: python <filename.py>')
          return
        }
        const baseName = file.split('.')[0]
        const target = `${baseName}.txt`
        if (FILES.includes(target)) {
          append(`Python 3.10.12 executing ${file}...`)
          const text = await loadTextFile(target)
          append('Output:')
          append(String(text).trim())
        } else {
          append(`python: can't open file '${file}': [Errno 2] No such file`)
        }
        return
      }

      if (cmd === 'javac') {
        const file = args[0]
        if (!file) {
          append('usage: javac <filename.java>')
          return
        }
        const baseName = file.split('.')[0]
        const target = `${baseName}.txt`
        if (FILES.includes(target)) {
          append(`Compiling ${file}...`)
          append(`java ${baseName}`)
          const text = await loadTextFile(target)
          append('Program Output:')
          append(String(text).trim())
        } else {
          append(`javac: file not found: ${file}`)
        }
        return
      }

      if (cmd === 'cat') {
        const fileName = args[0]
        if (!fileName) {
          append('usage: cat <file>')
          return
        }

        // Support virtual extensions by mapping to .txt files
        const baseName = fileName.replace(/\.(py|java|txt)$/, '')
        const ext = fileName.split('.').pop()
        const targetTxt = `${baseName}.txt`

        if (!FILES.includes(targetTxt)) {
          append(`cat: ${fileName}: No such file`)
          return
        }

        try {
          const text = await loadTextFile(targetTxt)
          const content = String(text || '').trim()

          if (ext === 'py') {
            append(`# Simulated script: ${fileName}`)
            append('import portfolio_data')
            append('')
            append('def display_info():')
            append(`    content = """${content}"""`)
            append('    print(content)')
            append('')
            append('if __name__ == "__main__":')
            append('    display_info()')
          } else if (ext === 'java') {
            append(`/**`)
            append(` * Generated Source: ${fileName}`)
            append(` */`)
            append(`public class Portfolio {`)
            append(`    public static void main(String[] args) {`)
            append(`        String data = "${content.replace(/"/g, '\\"')}";`)
            append(`        System.out.println(data);`)
            append(`    }`)
            append(`}`)
          } else {
            append(content)
          }
        } catch (err) {
          append(`cat: ${fileName}: failed to read`)
        }
        return
      }

      append(`${cmd}: command not found. Type 'help' for possible commands.`)
    } catch (err) {
      append('Error executing command.')
      console.error(err)
    }
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const cur = input.trim()
    if (!cur) return

    setHistory((prev) => [cur, ...prev])
    setHistoryIndex(-1)
    setInput('')
    await handleCommand(cur)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (historyIndex < history.length - 1) {
        const newIndex = historyIndex + 1
        setHistoryIndex(newIndex)
        setInput(history[newIndex])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setInput(history[newIndex])
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setInput('')
      }
    }
  }

  return (
    <div className="h-full flex flex-col bg-slate-950 border border-white/10 rounded-xl overflow-hidden shadow-2xl">
      {/* Terminal Header */}
      <div className="bg-slate-900 px-4 py-2 border-b border-white/5 flex justify-between items-center group">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-bold text-slate-400 uppercase tracking-tighter">bash — 80x24</span>
        </div>
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/20 group-hover:bg-red-500/50 transition-colors" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/20 group-hover:bg-yellow-500/50 transition-colors" />
          <div className="w-3 h-3 rounded-full bg-green-500/20 group-hover:bg-green-500/50 transition-colors" />
        </div>
      </div>

      {/* Terminal Content */}
      <div
        ref={containerRef}
        className="flex-1 overflow-auto p-6 scrollbar-thin scrollbar-thumb-white/10"
        id="term-output"
        onClick={() => inputRef.current?.focus()}
      >
        {lines.map((l, i) => (
          <div key={i} className={`whitespace-pre-wrap leading-relaxed ${l.startsWith(PROMPT) ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}>
            {l}
          </div>
        ))}

        <form onSubmit={onSubmit} className="mt-4 flex items-center">
          <div className="mr-2 text-emerald-400 font-bold whitespace-nowrap">{PROMPT}</div>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-emerald-200 outline-none font-mono caret-emerald-500"
            autoComplete="off"
            spellCheck={false}
          />
        </form>
      </div>

      {/* Terminal Footer */}
      <div className="bg-slate-900/50 px-4 py-1.5 border-t border-white/5 flex justify-between items-center">
        <div className="flex items-center gap-4 text-[10px] text-slate-500 font-mono">
          <span className="flex items-center gap-1"><Command className="w-3 h-3" /> UTF-8</span>
        </div>
        <div className="text-[10px] text-slate-600 font-mono italic">
          Press 'clear' to reset
        </div>
      </div>
    </div>
  )
}

