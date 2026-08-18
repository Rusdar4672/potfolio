import { useState } from 'react';
import { 
  Code, 
  Send, 
  Check, 
  Copy, 
  FileText,
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { PROFILE, TECH_STACK, PROJECTS } from './data';
import { SpotlightCard } from './components/SportlightCard';

export default function App() {
  const [copied, setCopied] = useState(false);
  const [termInput, setTermInput] = useState('');
  const [termHistory, setTermHistory] = useState<string[]>([
    'System ready. Type "help" or click quick commands below.',
  ]);

  const handleCopyTg = () => {
    navigator.clipboard.writeText(PROFILE.telegramHandle);
    setCopied(true);
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.85 } });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCommand = (cmd: string) => {
    const clean = cmd.trim().toLowerCase();
    let res = '';
    switch (clean) {
      case 'help':
        res = 'Available commands: stack, projects, status, contact, clear';
        break;
      case 'stack':
        res = TECH_STACK.map(s => s.name).join(' • ');
        break;
      case 'status':
        res = `Status: ${PROFILE.status}`;
        break;
      case 'projects':
        res = PROJECTS.map(p => `[${p.title}]`).join(' | ');
        break;
      case 'contact':
        res = `TG: ${PROFILE.telegramHandle} • Email: ${PROFILE.email}`;
        break;
      case 'clear':
        setTermHistory([]);
        setTermInput('');
        return;
      default:
        res = `Unknown command: "${clean}". Try "help"`;
    }
    setTermHistory(prev => [...prev, `> ${cmd}`, res]);
    setTermInput('');
  };

  return (
    <div className="min-h-screen relative text-zinc-100 bg-[#09090b]">
      {/* Background Lights */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-emerald-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed top-[45%] -right-20 w-[450px] h-[350px] bg-cyan-500/10 blur-[160px] rounded-full pointer-events-none" />

      {/* Floating Header */}
      <header className="sticky top-4 z-50 max-w-5xl mx-auto px-4">
        <nav className="flex items-center justify-between px-6 py-3 bg-zinc-900/60 backdrop-blur-xl border border-zinc-800/80 rounded-full shadow-2xl">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs tracking-wider uppercase text-zinc-200 font-bold">
              {PROFILE.name}<span className="text-emerald-400">.dev</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-medium text-zinc-400">
            <a href="#stack" className="hover:text-zinc-100 transition-colors">Стек</a>
            <a href="#projects" className="hover:text-zinc-100 transition-colors">Проекты</a>
            <a href="#contacts" className="hover:text-zinc-100 transition-colors">Контакты</a>
          </div>

          <a
            href="/resume.pdf"
            target="_blank"
            className="flex items-center gap-2 text-xs font-medium px-4 py-1.5 bg-zinc-800/80 hover:bg-zinc-700/80 text-zinc-200 rounded-full border border-zinc-700/60 transition"
          >
            <FileText className="w-3.5 h-3.5" />
            CV.pdf
          </a>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-16 pb-24 space-y-24">
        {/* Hero Section */}
        <section className="grid md:grid-cols-12 gap-8 items-center pt-4">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="md:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-medium">
              <Sparkles className="w-3 h-3" />
              {PROFILE.status}
            </div>

            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-[1.15] text-zinc-50">
              Архитектура, надежный бэкенд и быстрый UI.
            </h1>

            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-lg">
              {PROFILE.bio}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={PROFILE.telegram}
                target="_blank"
                className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-semibold text-xs rounded-xl shadow-lg shadow-emerald-500/15 transition-all active:scale-95"
              >
                <Send className="w-3.5 h-3.5" />
                Связаться в Telegram
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900/80 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 text-xs font-medium rounded-xl transition-all"
              >
                <Code className="w-3.5 h-3.5" />
                GitHub
              </a>
            </div>
          </motion.div>

          {/* Interactive Console */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="md:col-span-5 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 font-mono text-xs shadow-2xl flex flex-col justify-between h-[290px]"
          >
            <div className="flex items-center justify-between pb-2 border-b border-zinc-800/80 text-zinc-500 text-[11px]">
              <div className="flex gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
              </div>
              <span>bash terminal</span>
            </div>

            <div className="flex-1 overflow-y-auto py-2 space-y-1 text-zinc-400 text-[11px] scrollbar-none">
              {termHistory.map((line, i) => (
                <p key={i} className={line.startsWith('>') ? 'text-emerald-400 font-semibold' : 'text-zinc-400'}>
                  {line}
                </p>
              ))}
            </div>

            <div className="space-y-2 pt-2 border-t border-zinc-900">
              <form onSubmit={(e) => { e.preventDefault(); if (termInput) handleCommand(termInput); }} className="flex items-center gap-2">
                <span className="text-emerald-400">❯</span>
                <input
                  type="text"
                  value={termInput}
                  onChange={(e) => setTermInput(e.target.value)}
                  placeholder="type 'help'..."
                  className="bg-transparent focus:outline-none text-zinc-200 w-full placeholder:text-zinc-600 text-xs"
                />
              </form>
              <div className="flex gap-1.5 overflow-x-auto text-[10px] text-zinc-500">
                {['help', 'stack', 'projects', 'contact', 'clear'].map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => handleCommand(cmd)}
                    className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:text-zinc-300 rounded"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* Bento Tech Stack Grid */}
        <section id="stack" className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">Инженерный стек</h2>
            <p className="text-zinc-400 text-xs mt-1">Технологии и ключевые компетенции</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {TECH_STACK.map((item, idx) => (
              <SpotlightCard key={idx} className="flex flex-col justify-between h-32">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-zinc-200 text-sm">{item.name}</h3>
                    <p className="text-xs text-zinc-500 mt-0.5">{item.category}</p>
                  </div>
                  <span className="px-2 py-0.5 bg-zinc-900 border border-zinc-800 text-[10px] text-emerald-400 font-mono rounded-md">
                    {item.badge}
                  </span>
                </div>
                <div className="text-[11px] font-mono text-zinc-400 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  {item.level}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* Bento Featured Projects */}
        <section id="projects" className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-zinc-100">Ключевые проекты</h2>
            <p className="text-zinc-400 text-xs mt-1">Реализованные кейсы и архитектура</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {PROJECTS.map((proj, idx) => (
              <SpotlightCard
                key={idx}
                className={`flex flex-col justify-between ${
                  proj.featured ? 'md:col-span-6' : 'md:col-span-12'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono text-emerald-400 uppercase tracking-wide">
                      {proj.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {proj.githubUrl && (
                        <a href={proj.githubUrl} target="_blank" className="text-zinc-400 hover:text-zinc-100 transition p-1">
                          <Code className="w-4 h-4" />
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a href={proj.liveUrl} target="_blank" className="text-zinc-400 hover:text-zinc-100 transition p-1">
                          <ArrowUpRight className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-zinc-100 tracking-tight">{proj.title}</h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{proj.description}</p>
                  
                  {proj.metrics && (
                    <div className="inline-block px-2.5 py-1 bg-zinc-900 border border-zinc-800 rounded-md font-mono text-[11px] text-zinc-300">
                      ⚡ {proj.metrics}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap gap-1.5 pt-6">
                  {proj.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-2 py-0.5 bg-zinc-900 border border-zinc-800/80 text-zinc-400 text-[10px] rounded-md font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* Contact Block */}
        <section id="contacts" className="relative p-8 sm:p-12 rounded-3xl bg-zinc-950 border border-zinc-800/80 overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] pointer-events-none" />
          
          <div className="max-w-xl space-y-5 relative z-10">
            <h2 className="text-3xl font-black text-zinc-100 tracking-tight">Обсудим задачи и сотрудничество</h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Всегда открыт к интересным предложениям и сильным проектам. Свяжись со мной напрямую:
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={handleCopyTg}
                className="flex items-center gap-2 px-5 py-2.5 bg-zinc-900 hover:bg-zinc-800 border border-zinc-700/80 text-xs font-semibold rounded-xl text-zinc-200 transition-all active:scale-95"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Скопировано!' : `Скопировать ${PROFILE.telegramHandle}`}
              </button>

              <a
                href={PROFILE.telegram}
                target="_blank"
                className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-semibold rounded-xl transition"
              >
                <Send className="w-4 h-4" />
                Написать в чат
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-900 py-8 text-center text-xs text-zinc-600 font-mono">
        {PROFILE.name} • {new Date().getFullYear()}
      </footer>
    </div>
  );
}