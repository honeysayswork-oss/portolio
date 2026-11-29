import React, { useState, useRef, useEffect } from 'react';
import { Terminal, Send, Sparkles, CheckCircle2, CornerDownLeft, Maximize2 } from 'lucide-react';
import { saiTasks } from '../data/saiTasks';
import { sound } from '../utils/audio';

interface TerminalLine {
  type: 'input' | 'output' | 'system' | 'error' | 'success';
  text: string | React.ReactNode;
}

export const CyberTerminal: React.FC = () => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<TerminalLine[]>([
    {
      type: 'system',
      text: 'HONEY OS [Version 2.6.0] // S&AI Verification Terminal Active',
    },
    {
      type: 'output',
      text: 'Type "help" to see available commands or click quick action chips below.',
    },
  ]);

  const terminalEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    sound.playClick();

    const newHistory: TerminalLine[] = [
      ...history,
      { type: 'input', text: `honey@adypu:~$ ${cmd}` },
    ];

    if (!trimmed) {
      setHistory(newHistory);
      return;
    }

    if (trimmed === 'clear') {
      setHistory([]);
      return;
    }

    if (trimmed === 'help') {
      newHistory.push({
        type: 'output',
        text: (
          <div className="space-y-1 text-xs font-mono">
            <p className="text-cyberCyan font-bold">AVAILABLE COMMANDS:</p>
            <p><span className="text-electric">whoami</span> - Identity, URN & Academic profile</p>
            <p><span className="text-electric">prs</span> - Inspect all 10 S&AI Pull Requests</p>
            <p><span className="text-electric">fetch &lt;id&gt;</span> - Inspect task details (e.g. fetch R22-T001)</p>
            <p><span className="text-electric">skills</span> - Display technical stack overview</p>
            <p><span className="text-electric">contact</span> - Output direct developer reach-out channels</p>
            <p><span className="text-electric">clear</span> - Clear screen</p>
          </div>
        ),
      });
    } else if (trimmed === 'whoami') {
      newHistory.push({
        type: 'output',
        text: (
          <div className="space-y-1 text-xs font-mono">
            <p className="text-white font-bold">HONEY KUMAR</p>
            <p className="text-zinc-400">Role: Software Developer & Systems Engineer</p>
            <p className="text-cyberCyan">URN: e26b07f0717</p>
            <p className="text-zinc-300">Institution: NST ADYPU (Newton School of Technology)</p>
            <p className="text-neonGreen">Specialization: Algorithmic Invariants, C++17, Python, Full-Stack</p>
          </div>
        ),
      });
    } else if (trimmed === 'prs') {
      newHistory.push({
        type: 'output',
        text: (
          <div className="space-y-1 text-xs font-mono">
            <p className="text-neonGreen font-bold mb-1">ALL 10 VERIFIED S&AI PULL REQUESTS:</p>
            {saiTasks.map((t) => (
              <div key={t.id} className="flex items-center gap-2">
                <span className="text-blue-400">{t.id}</span>
                <span className="text-zinc-500">→</span>
                <a
                  href={t.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cyberCyan underline hover:text-white"
                >
                  PR #{t.prNum} ({t.target})
                </a>
                <span className="text-emerald-400 text-[10px]">✓ PASS</span>
              </div>
            ))}
          </div>
        ),
      });
    } else if (trimmed.startsWith('fetch')) {
      const targetId = trimmed.replace('fetch', '').trim().toUpperCase();
      const task = saiTasks.find(
        (t) => t.id.toUpperCase() === targetId || t.prNum.toString() === targetId
      );
      if (task) {
        newHistory.push({
          type: 'success',
          text: (
            <div className="space-y-1.5 text-xs font-mono bg-black/40 p-2.5 rounded-lg border border-white/10">
              <p className="text-white font-bold">{task.id}: {task.title}</p>
              <p className="text-zinc-400">File: {task.file}</p>
              <p className="text-red-400">Wrong: {task.whatWasWrong}</p>
              <p className="text-blue-400">Mattered: {task.whyItMattered}</p>
              <p className="text-emerald-400">Check: python3 work/{task.id}/check.py (100% Pass)</p>
              <a
                href={task.prUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-1 text-cyberCyan underline"
              >
                Open PR #{task.prNum} on GitHub →
              </a>
            </div>
          ),
        });
      } else {
        newHistory.push({
          type: 'error',
          text: `Task "${targetId}" not found. Try "fetch R22-T001" through "fetch R22-T010".`,
        });
      }
    } else if (trimmed === 'skills') {
      newHistory.push({
        type: 'output',
        text: (
          <div className="space-y-1 text-xs font-mono">
            <p className="text-cyberCyan font-bold">CORE CAPABILITIES:</p>
            <p>• Languages: C++ (C++17/20), Python 3, TypeScript, JavaScript, HTML5/CSS3</p>
            <p>• Frameworks: React, Tailwind CSS, Framer Motion, Node.js, Express</p>
            <p>• Systems: CMake, Docker, Git, Linux/macOS Shell, GDB</p>
          </div>
        ),
      });
    } else if (trimmed === 'contact') {
      newHistory.push({
        type: 'output',
        text: (
          <div className="space-y-1 text-xs font-mono">
            <p className="text-white font-bold">TRANSMISSION CHANNELS:</p>
            <p>Email: <a href="mailto:honeysayswork@gmail.com" className="text-cyberCyan underline">honeysayswork@gmail.com</a></p>
            <p>GitHub: <a href="https://github.com/honeysayswork-oss" target="_blank" className="text-cyberCyan underline">github.com/honeysayswork-oss</a></p>
            <p>LinkedIn: <a href="https://www.linkedin.com/in/honey-kumar-87ba15395/" target="_blank" className="text-cyberCyan underline">linkedin.com/in/honey-kumar</a></p>
          </div>
        ),
      });
    } else {
      newHistory.push({
        type: 'error',
        text: `Command not recognized: "${trimmed}". Type "help" for a list of commands.`,
      });
    }

    setHistory(newHistory);
    setInput('');
  };

  const quickChips = ['help', 'whoami', 'prs', 'fetch R22-T001', 'skills', 'clear'];

  return (
    <div className="w-full bg-[#0d1017] rounded-2xl border border-white/10 shadow-2xl overflow-hidden font-mono text-xs">
      {/* Terminal Titlebar */}
      <div className="px-4 py-2.5 bg-[#161a24] border-b border-white/10 flex items-center justify-between select-none">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          <span className="text-[11px] text-zinc-400 ml-2 font-mono flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-cyberCyan" />
            honey@adypu-system:~ (interactive)
          </span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          LIVE SHELL
        </div>
      </div>

      {/* Output Console Log */}
      <div className="p-4 sm:p-5 h-64 overflow-y-auto space-y-2.5 text-zinc-300">
        {history.map((item, idx) => (
          <div key={idx} className="leading-relaxed">
            {item.type === 'input' && (
              <span className="text-zinc-400">{item.text}</span>
            )}
            {item.type === 'system' && (
              <span className="text-blue-400 font-semibold">{item.text}</span>
            )}
            {item.type === 'output' && (
              <div className="text-zinc-300">{item.text}</div>
            )}
            {item.type === 'success' && (
              <div className="text-emerald-400">{item.text}</div>
            )}
            {item.type === 'error' && (
              <span className="text-red-400">{item.text}</span>
            )}
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Quick Action Chips */}
      <div className="px-4 py-2 bg-[#12151e] border-t border-white/5 flex items-center gap-2 overflow-x-auto scrollbar-none">
        <span className="text-[10px] text-zinc-500 uppercase tracking-wider shrink-0">Quick Run:</span>
        {quickChips.map((chip) => (
          <button
            key={chip}
            onClick={() => handleCommand(chip)}
            className="px-2.5 py-0.5 rounded bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white text-[11px] border border-white/5 transition-colors cursor-pointer shrink-0"
          >
            {chip}
          </button>
        ))}
      </div>

      {/* Command Input Field */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCommand(input);
        }}
        className="px-4 py-2.5 bg-[#0a0d14] border-t border-white/10 flex items-center gap-2"
      >
        <span className="text-cyberCyan font-bold">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type command (e.g. prs, whoami, help)..."
          className="flex-1 bg-transparent text-white text-xs outline-none placeholder-zinc-600 font-mono"
        />
        <button
          type="submit"
          className="p-1 rounded text-zinc-400 hover:text-cyberCyan transition-colors cursor-pointer"
        >
          <CornerDownLeft className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
};
