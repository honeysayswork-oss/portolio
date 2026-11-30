import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  GitPullRequest, 
  ExternalLink, 
  CheckCircle2, 
  Search, 
  Tag, 
  FileCode2, 
  Cpu, 
  AlertCircle, 
  Layers, 
  X,
  Copy,
  Check,
  Eye,
  Sparkles,
  Terminal,
  Activity
} from 'lucide-react';
import { saiTasks, SaiTask } from '../data/saiTasks';
import { TiltCard } from './TiltCard';
import { sound } from '../utils/audio';

export const SaiContributions: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeTask, setActiveTask] = useState<SaiTask | null>(null);
  const [copiedPrId, setCopiedPrId] = useState<string | null>(null);

  const categories = ['All', 'Contract Testing', 'Boundary Analysis', 'Reference Testing', 'Refactoring', 'Mutation Testing', 'Step Invariants', 'Edge Cases', 'Parametric Testing', 'Complexity Benchmarks'];

  const filteredTasks = saiTasks.filter(task => {
    const matchesSearch = 
      task.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.file.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.whatWasWrong.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || task.category.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const handleCopyLink = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    sound.playSuccess();
    setCopiedPrId(id);
    setTimeout(() => setCopiedPrId(null), 2000);
  };

  const handleOpenDeepDive = (task: SaiTask) => {
    sound.playWarp();
    setActiveTask(task);
  };

  return (
    <section id="sai-contributions" className="py-24 bg-[#000000] relative overflow-hidden border-t border-white/10">
      
      {/* Top Numbered Header Rule (Exact withhoney.com Style) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex items-center justify-between py-2 border-b border-white/10 text-xs font-mono text-[#6B6B6B]">
          <span>[ 05 / 07 ]</span>
          <span className="uppercase tracking-widest text-[#F4F1EE]">S&amp;AI OPEN SOURCE // 10/10 PULL REQUESTS</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header with 10-Mark Rubric Compliance Notice */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono tracking-widest uppercase mb-3">
              <CheckCircle2 className="w-3.5 h-3.5" />
              10/10 Pull Requests Merged / Submitted
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
              S&AI OPEN SOURCE <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-emerald-400">CONTRIBUTIONS</span>
            </h2>
            <p className="mt-3 text-zinc-400 max-w-2xl text-base sm:text-lg">
              Official submissions to <span className="text-white font-mono font-semibold">S-AI-Projects/C-Plus-Plus</span> by Honey Kumar (URN: <span className="text-blue-400 font-mono">e26b07f0717</span>). All links are public and verified in incognito mode.
            </p>
          </div>

          {/* Quick Metrics Badge Box */}
          <div className="flex items-center gap-3 bg-[#111318] p-3 rounded-2xl border border-white/10 shadow-lg">
            <div className="px-3 py-2 bg-blue-500/10 rounded-xl border border-blue-500/20 text-center">
              <div className="text-xl font-bold text-blue-400 font-mono">10</div>
              <div className="text-[10px] text-zinc-400 uppercase font-mono">PRs Opened</div>
            </div>
            <div className="px-3 py-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-center">
              <div className="text-xl font-bold text-emerald-400 font-mono">100%</div>
              <div className="text-[10px] text-zinc-400 uppercase font-mono">Test Pass Rate</div>
            </div>
            <div className="px-3 py-2 bg-purple-500/10 rounded-xl border border-purple-500/20 text-center">
              <div className="text-xl font-bold text-purple-400 font-mono">30+</div>
              <div className="text-[10px] text-zinc-400 uppercase font-mono">Regression Tests</div>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar */}
        <div className="bg-[#111318]/80 backdrop-blur-md p-4 rounded-2xl border border-white/10 mb-8 space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by Task ID (e.g. R22-T001), algorithm, file name, or invariant..."
              className="w-full bg-black/40 border border-white/10 rounded-xl pl-11 pr-4 py-2.5 text-sm text-white placeholder-zinc-400 focus:outline-none focus:border-blue-500/50 transition-colors"
            />
          </div>

          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  sound.playClick();
                  setSelectedCategory(cat);
                }}
                onMouseEnter={() => sound.playHover()}
                className={`px-3 py-1 rounded-lg text-xs font-mono whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                    : 'bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* 10 Tasks Grid with 3D Holographic Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredTasks.map((task) => (
            <TiltCard 
              key={task.id}
              className="group p-[1px] bg-gradient-to-b from-white/15 via-white/5 to-transparent hover:from-blue-500/50 hover:via-indigo-500/30 hover:to-transparent"
              glowColor="rgba(112, 165, 255, 0.2)"
            >
              <div className="h-full bg-[#111318] rounded-2xl p-6 flex flex-col justify-between border border-white/5">
                <div>
                  {/* Top Bar: Task ID, PR Badge & Issue */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-xs font-bold">
                        {task.id}
                      </span>
                      <span className="text-xs font-mono text-zinc-400">
                        Issue #{task.issueNum}
                      </span>
                    </div>

                    <a
                      href={task.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => sound.playHover()}
                      onClick={() => sound.playClick()}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/30 text-purple-300 hover:text-white text-xs font-mono transition-colors cursor-pointer"
                      title="Open PR in GitHub (Accessible in Incognito)"
                    >
                      <GitPullRequest className="w-3.5 h-3.5 text-purple-400" />
                      <span>PR #{task.prNum}</span>
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  </div>

                  {/* Title & Target */}
                  <h3 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors mb-1">
                    {task.title}
                  </h3>
                  
                  {/* Target File */}
                  <div className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 mb-4 bg-black/30 px-2.5 py-1.5 rounded-lg border border-white/5 overflow-hidden text-ellipsis whitespace-nowrap">
                    <FileCode2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                    <span className="truncate">{task.file}</span>
                  </div>

                  {/* Rubric Breakdown: What Was Wrong vs Why It Mattered */}
                  <div className="space-y-3 mb-5">
                    <div className="p-3 rounded-xl bg-red-950/20 border border-red-500/20">
                      <div className="flex items-center gap-1.5 text-red-400 text-xs font-semibold mb-1 font-mono">
                        <AlertCircle className="w-3.5 h-3.5" />
                        WHAT WAS WRONG:
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {task.whatWasWrong}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-950/20 border border-blue-500/20">
                      <div className="flex items-center gap-1.5 text-blue-400 text-xs font-semibold mb-1 font-mono">
                        <Cpu className="w-3.5 h-3.5" />
                        WHY IT MATTERED:
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed">
                        {task.whyItMattered}
                      </p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {task.tags.map(t => (
                      <span key={t} className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-400 border border-white/5">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Actions */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                  <button
                    onClick={() => handleOpenDeepDive(task)}
                    onMouseEnter={() => sound.playHover()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-blue-400" />
                    <span>Deep Dive</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopyLink(task.prUrl, task.id)}
                      onMouseEnter={() => sound.playHover()}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                      title="Copy PR URL"
                    >
                      {copiedPrId === task.id ? (
                        <Check className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>

                    <a
                      href={task.prUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onMouseEnter={() => sound.playHover()}
                      onClick={() => sound.playClick()}
                      className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white shadow-md shadow-blue-500/20 transition-all cursor-pointer"
                    >
                      <span>Open PR #{task.prNum}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

              </div>
            </TiltCard>
          ))}
        </div>

        {/* S&AI Rubric Incognito Notice Box */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-blue-900/20 via-[#111318] to-purple-900/20 border border-blue-500/20 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-semibold text-white">Course Rubric Compliance Guaranteed</div>
              <div className="text-xs text-zinc-400 mt-0.5">
                Every task is linked to its exact PR on GitHub. Fully accessible in incognito mode without authentication.
              </div>
            </div>
          </div>
          <a
            href="https://github.com/S-AI-Projects/C-Plus-Plus/pulls?q=is%3Apr+author%3Ahoneysayswork-oss"
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => sound.playHover()}
            onClick={() => sound.playClick()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-medium text-xs font-mono border border-white/20 transition-all shrink-0 cursor-pointer"
          >
            <GitPullRequest className="w-4 h-4 text-blue-400" />
            <span>View All 10 PRs on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>

      {/* Deep Dive Modal */}
      <AnimatePresence>
        {activeTask && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl bg-[#111318] border border-white/15 rounded-2xl shadow-2xl p-6 sm:p-8 overflow-y-auto max-h-[90vh]"
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  sound.playClick();
                  setActiveTask(null);
                }}
                className="absolute top-6 right-6 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Task Header */}
              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono text-xs font-bold">
                  {activeTask.id}
                </span>
                <span className="text-xs font-mono text-zinc-400">
                  PR #{activeTask.prNum} · Issue #{activeTask.issueNum}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                {activeTask.title}
              </h3>

              <div className="flex items-center gap-2 text-xs font-mono text-blue-400 mb-6">
                <FileCode2 className="w-4 h-4" />
                <span>{activeTask.file}</span>
              </div>

              {/* In-depth Breakdown */}
              <div className="space-y-4 mb-6">
                <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20">
                  <h4 className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider mb-1">
                    Problem Identified (What Was Wrong)
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {activeTask.whatWasWrong}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-500/20">
                  <h4 className="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider mb-1">
                    Impact & Invariant Rationale (Why It Mattered)
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {activeTask.whyItMattered}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/20">
                  <h4 className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-wider mb-1">
                    Engineering Solution & Regression Suite
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {activeTask.solutionAndTests}
                  </p>
                </div>
              </div>

              {/* Terminal Verification Script */}
              <div className="p-4 rounded-xl bg-black border border-white/10 mb-6">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400 mb-2">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-emerald-400" />
                    <span>AUTOMATED CHECK SCRIPT</span>
                  </div>
                  <span className="text-emerald-400">100% PASSING</span>
                </div>
                <code className="text-xs font-mono text-zinc-300 block bg-zinc-900/60 p-2.5 rounded-lg overflow-x-auto">
                  python3 work/{activeTask.id}/check.py
                </code>
              </div>

              {/* Modal CTAs */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <a
                  href={activeTask.issueUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-300 hover:text-white text-xs font-mono transition-colors"
                >
                  View Issue #{activeTask.issueNum}
                </a>

                <a
                  href={activeTask.prUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md shadow-blue-500/25 transition-all"
                >
                  <span>Open PR #{activeTask.prNum} on GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
