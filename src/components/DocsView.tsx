import React, { useState, useEffect } from 'react';
import { ArrowRight, Code2, Network, Terminal, ShieldCheck, Box, GitMerge, Copy, Check, ExternalLink, ChevronRight, Package } from 'lucide-react';

export const DocsView = () => {
  const [activeId, setActiveId] = useState('overview');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copyCmd = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['overview', 'build', 'route', 'execute', 'eval', 'quickstart'];
      const scrollY = window.scrollY + 120;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveId(id);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 96, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'build', label: 'build-with-ai' },
    { id: 'route', label: 'Model Router' },
    { id: 'execute', label: 'Terminal Agent' },
    { id: 'eval', label: 'AgentBench' },
    { id: 'quickstart', label: 'Quickstart' }
  ];

  const CmdBlock = ({ id, cmds }: { id: string; cmds: string[] }) => (
    <div className="bg-zinc-950 rounded-xl overflow-hidden border border-zinc-800/90 my-5 shadow-sm">
      <div className="flex items-center justify-between px-4 py-2 bg-zinc-900/70 border-b border-zinc-800/80">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-zinc-700" />
            <div className="w-2 h-2 rounded-full bg-zinc-700" />
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <span className="font-mono text-[11px] text-zinc-500">bash</span>
        </div>
        <button
          onClick={() => copyCmd(id, cmds.filter(l => !l.startsWith('#') && l.trim() !== '').map(l => l.replace(/^\$\s*/, '')).join('\n'))}
          className="flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-mono text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer"
        >
          {copiedId === id ? <><Check className="w-3 h-3 text-emerald-400" /> <span className="text-emerald-400">Copied</span></> : <><Copy className="w-3 h-3" /> Copy</>}
        </button>
      </div>
      <div className="p-4 overflow-x-auto">
        <pre className="font-mono text-[12.5px] leading-relaxed text-zinc-300">
          {cmds.map((line, i) => (
            <div key={i}>
              {line.startsWith('#') ? (
                <span className="text-zinc-500">{line}</span>
              ) : line.startsWith('$') ? (
                <><span className="text-emerald-400 font-semibold select-none">$</span>{line.slice(1)}</>
              ) : (
                <span className="text-zinc-400">{line}</span>
              )}
            </div>
          ))}
        </pre>
      </div>
    </div>
  );

  const SectionHeader = ({
    step,
    stage,
    title,
    stats,
    repo,
    pkgUrl,
    pkgLabel
  }: {
    step: string;
    stage: string;
    title: string;
    stats: string;
    repo: string;
    pkgUrl: string;
    pkgLabel: string;
  }) => (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
      <div className="flex flex-wrap items-center gap-2.5">
        <span className="px-2 py-0.5 rounded bg-zinc-100 border border-zinc-200/80 font-mono text-[11px] font-bold text-zinc-700">
          <span className="text-emerald-600">{step}</span> / {stage}
        </span>
        <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">{title}</h2>
        <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 font-mono text-[11px] font-semibold">
          {stats}
        </span>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        <a
          href={pkgUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-50 border border-zinc-200 text-[12px] font-semibold text-zinc-700 hover:border-emerald-300 hover:text-emerald-700 transition-colors"
        >
          <Package className="w-3.5 h-3.5 text-emerald-600" />
          <span>{pkgLabel}</span>
        </a>
        <a
          href={repo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-50 border border-zinc-200 text-[12px] font-semibold text-zinc-700 hover:border-zinc-300 hover:text-zinc-900 transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>GitHub</span>
        </a>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto px-6 pt-24 pb-28 flex gap-12 relative min-h-screen">
      {/* Sidebar */}
      <aside className="w-52 shrink-0 hidden md:block">
        <div className="sticky top-24 py-2">
          <h3 className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest mb-3 px-3">Documentation</h3>
          <nav className="flex flex-col gap-0.5 border-l border-zinc-200">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-left pl-4 pr-3 py-1.5 text-[13px] font-medium transition-colors -ml-px border-l-2 cursor-pointer ${
                  activeId === item.id
                    ? 'border-emerald-500 text-emerald-700 font-semibold'
                    : 'border-transparent text-zinc-500 hover:text-zinc-900 hover:border-zinc-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
          <div className="mt-8 pt-5 border-t border-zinc-200/80 px-3 flex flex-col gap-2">
            <a href="https://github.com/PicadoLabs" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-[12px] font-semibold text-zinc-500 hover:text-zinc-900 transition-colors">
              <ExternalLink className="w-3.5 h-3.5" /> GitHub Org
            </a>
            <a href="https://github.com/Kaap10" target="_blank" rel="noopener noreferrer" className="text-[11px] font-medium text-zinc-400 hover:text-emerald-600 transition-colors">
              Maintained by @Kaap10
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 max-w-3xl min-w-0">

        {/* Mobile Section Nav */}
        <div className="md:hidden sticky top-16 z-30 -mx-6 px-6 py-2.5 mb-6 bg-white/95 backdrop-blur-md border-b border-zinc-200 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`shrink-0 px-3 py-1 text-[12px] font-semibold rounded-full transition-colors ${
                activeId === item.id ? 'bg-emerald-500 text-white' : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* ── OVERVIEW ── */}
        <section id="overview" className="mb-14 scroll-mt-24">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-emerald-600 uppercase tracking-widest mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            Architecture
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-zinc-900 tracking-tight mb-3">PicadoLabs Stack</h1>
          <p className="text-[15px] text-zinc-600 leading-relaxed mb-6">
            Deterministic, verify-first infrastructure for autonomous AI agents. Every task flows through a strict closed-loop: <strong className="text-zinc-900">Plan → Route → Execute → Verify → Evaluate</strong>.
          </p>

          {/* Minimal Pipeline Diagram */}
          <div className="bg-zinc-50/80 rounded-xl border border-zinc-200/90 p-5 md:p-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-2.5">
              {[
                { icon: Code2, label: 'Plan', sub: 'build-with-ai', step: '01' },
                { icon: Network, label: 'Route', sub: 'Model Router', step: '02' },
                { icon: Terminal, label: 'Execute', sub: 'Terminal Agent', step: '03' },
                { icon: ShieldCheck, label: 'Verify', sub: 'AST + Tests', step: '04' },
                { icon: Box, label: 'Evaluate', sub: 'AgentBench', step: '05' }
              ].map((s, i) => (
                <React.Fragment key={i}>
                  <div className="flex flex-col items-center text-center w-full md:w-auto">
                    <div className="w-10 h-10 bg-white rounded-lg border border-zinc-200 flex items-center justify-center mb-1.5 shadow-xs">
                      <s.icon className="w-4 h-4 text-zinc-800" />
                    </div>
                    <strong className="text-[12px] text-zinc-900">{s.label}</strong>
                    <span className="text-[11px] text-zinc-500">{s.sub}</span>
                  </div>
                  {i < 4 && <ArrowRight className="w-4 h-4 text-emerald-500/70 shrink-0 rotate-90 md:rotate-0" />}
                </React.Fragment>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-zinc-200/80 border-dashed flex items-center justify-center gap-2 text-[11px] font-mono">
              <span className="text-zinc-400">ON FAILURE →</span>
              <span className="px-2.5 py-0.5 rounded-full bg-zinc-900 text-white font-semibold">Auto-Repair Loop → Step 03</span>
            </div>
          </div>

          {/* Compact System Matrix */}
          <div className="mt-8 bg-white rounded-xl border border-zinc-200 overflow-hidden text-[13px]">
            <div className="hidden md:grid grid-cols-[1.1fr_0.6fr_1.6fr_1.7fr] gap-4 bg-zinc-50 border-b border-zinc-200 px-4 py-2.5 font-semibold text-zinc-500 text-[11px] uppercase tracking-wider">
              <div>Project</div>
              <div>Stage</div>
              <div>Problem</div>
              <div>Picado Edge</div>
            </div>
            {[
              { project: 'build-with-ai', link: 'https://github.com/PicadoLabs/build-with-ai', stage: 'Plan', problem: 'Blank-canvas paralysis and context drift across long AI sessions.', edge: 'Zero-API CLI with 11 templates & persistent .buildwithai/ memory.' },
              { project: 'Model Router', link: 'https://github.com/PicadoLabs/ai-model-router', stage: 'Route', problem: 'Ballooning API costs, rate limits, and opaque model selection.', edge: 'Sub-3ms Pareto routing, Thompson Sampling RL & Traffic Control UI.' },
              { project: 'Terminal Agent', link: 'https://github.com/PicadoLabs/terminal-agent', stage: 'Execute', problem: 'Agents make unverified edits and silently break repository builds.', edge: 'Verify-first sandboxing (psutil/Docker), 12-cat repair & instant rollback.' },
              { project: 'AgentBench', link: 'https://github.com/PicadoLabs/agent-bench', stage: 'Evaluate', problem: 'Toy benchmarks miss multi-turn repo workflows and lock providers.', edge: 'GitHub PR ingestion, 12 polyglot tasks, $0 Ollama mode & 5D scoring.' }
            ].map((row, i) => (
              <div key={i} className={`grid grid-cols-1 md:grid-cols-[1.1fr_0.6fr_1.6fr_1.7fr] px-4 py-3 items-start gap-2 md:gap-4 ${i < 3 ? 'border-b border-zinc-100' : ''}`}>
                <div><a href={row.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-600 hover:text-emerald-700">{row.project}</a></div>
                <div><span className="inline-flex px-2 py-0.5 rounded bg-zinc-100 text-[11px] font-mono font-semibold text-zinc-700">{row.stage}</span></div>
                <div className="text-zinc-600 leading-snug">{row.problem}</div>
                <div className="text-zinc-800 font-medium leading-snug">{row.edge}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── 1. BUILD-WITH-AI ── */}
        <section id="build" className="pt-12 border-t border-zinc-200/80 mb-14 scroll-mt-24">
          <SectionHeader
            step="01"
            stage="PLAN"
            title="build-with-ai"
            stats="30+ contributors • 1.5k+ downloads"
            repo="https://github.com/PicadoLabs/build-with-ai"
            pkgUrl="https://www.npmjs.com/package/build-with-ai"
            pkgLabel="npm v1.4.0"
          />
          <p className="text-[14.5px] text-zinc-600 leading-relaxed mb-4">
            Zero-API, local-first CLI that generates structured architecture plans before code is written. Persists decisions to <code className="bg-zinc-100 px-1.5 py-0.5 rounded text-[12.5px] font-mono text-zinc-800">.buildwithai/</code> and injects context into downstream prompts.
          </p>
          <div className="bg-zinc-50/70 border border-zinc-200/80 rounded-xl p-4 grid sm:grid-cols-2 gap-3 text-[13px] mb-4">
            <div><span className="text-zinc-400 font-medium block text-[11px] uppercase tracking-wider">Stack</span><span className="text-zinc-800 font-medium">Node.js (&gt;=18), TypeScript, npx</span></div>
            <div><span className="text-zinc-400 font-medium block text-[11px] uppercase tracking-wider">Cost</span><span className="text-zinc-800 font-medium">$0 — Zero API keys required</span></div>
            <div className="sm:col-span-2"><span className="text-zinc-400 font-medium block text-[11px] uppercase tracking-wider">Templates</span><span className="text-zinc-800 font-medium">11 production templates (SaaS MVP, Full-Stack, REST API, FastAPI, Mobile, Flutter, Electron, Chrome Ext, AI Agent, Multi-Agent, Discord Bot)</span></div>
          </div>
          <CmdBlock id="build-1" cmds={[
            '# Initialize a structured project plan',
            '$ npm install -g build-with-ai',
            '$ npx build-with-ai init',
            '$ npx build-with-ai next',
            '$ npx build-with-ai done'
          ]} />
        </section>

        {/* ── 2. MODEL ROUTER ── */}
        <section id="route" className="pt-12 border-t border-zinc-200/80 mb-14 scroll-mt-24">
          <SectionHeader
            step="02"
            stage="ROUTE"
            title="Model Router"
            stats="13+ contributors • 4k+ PyPI downloads"
            repo="https://github.com/PicadoLabs/ai-model-router"
            pkgUrl="https://pypi.org/project/model-router-cli/"
            pkgLabel="PyPI v1.2.0"
          />
          <p className="text-[14.5px] text-zinc-600 leading-relaxed mb-4">
            Sub-3ms Pareto routing engine and AI Traffic Control Room. Combines regex heuristics (&lt;2.5ms), dense ONNX semantic embeddings, and Thompson Sampling RL auto-tuning with circuit-breaker fallbacks.
          </p>
          <div className="bg-zinc-50/70 border border-zinc-200/80 rounded-xl p-4 grid sm:grid-cols-2 gap-3 text-[13px] mb-4">
            <div><span className="text-zinc-400 font-medium block text-[11px] uppercase tracking-wider">Stack</span><span className="text-zinc-800 font-medium">Python (&gt;=3.10), FastAPI, React 18, Typer</span></div>
            <div><span className="text-zinc-400 font-medium block text-[11px] uppercase tracking-wider">Observability</span><span className="text-zinc-800 font-medium">OpenTelemetry + Prometheus /metrics</span></div>
          </div>
          <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden text-[12.5px] mb-4">
            <div className="grid grid-cols-3 bg-zinc-50 border-b border-zinc-200 px-4 py-2 text-zinc-500 font-semibold">
              <div>Task</div><div>Constraint</div><div>Selected Model</div>
            </div>
            <div className="grid grid-cols-3 px-4 py-2 border-b border-zinc-100"><div className="text-zinc-800">Simple refactor</div><div className="text-amber-600 font-mono">latency &lt; 500ms</div><div className="font-mono text-zinc-700">Llama-3 (Groq)</div></div>
            <div className="grid grid-cols-3 px-4 py-2 border-b border-zinc-100"><div className="text-zinc-800">API integration</div><div className="text-amber-600 font-mono">cost &lt; $0.02</div><div className="font-mono text-zinc-700">GPT-4o-mini</div></div>
            <div className="grid grid-cols-3 px-4 py-2"><div className="text-zinc-800">Architecture</div><div className="text-amber-600 font-mono">quality &gt; 95%</div><div className="font-mono text-zinc-700">Claude 3.5 Sonnet</div></div>
          </div>
          <CmdBlock id="route-1" cmds={[
            '$ pip install model-router-cli',
            '$ modelrouter doctor',
            '$ modelrouter route "Write an optimized async task worker in Python"',
            '$ modelrouter ui --open-browser'
          ]} />
        </section>

        {/* ── 3. TERMINAL AGENT ── */}
        <section id="execute" className="pt-12 border-t border-zinc-200/80 mb-14 scroll-mt-24">
          <SectionHeader
            step="03"
            stage="EXECUTE"
            title="Terminal Agent"
            stats="3+ contributors • 1.1k+ PyPI downloads"
            repo="https://github.com/PicadoLabs/terminal-agent"
            pkgUrl="https://pypi.org/project/terminal-agent-cli/"
            pkgLabel="PyPI v0.1.1"
          />
          <p className="text-[14.5px] text-zinc-600 leading-relaxed mb-4">
            Verify-first autonomous coding agent enforcing <strong className="text-zinc-900">Observe → Plan → Act → Test → Independent Verify → Repair</strong> inside isolated sandboxes with instant checkpoint rollback.
          </p>
          <div className="bg-zinc-50/70 border border-zinc-200/80 rounded-xl p-4 grid sm:grid-cols-2 gap-3 text-[13px] mb-4">
            <div><span className="text-zinc-400 font-medium block text-[11px] uppercase tracking-wider">Sandboxing</span><span className="text-zinc-800 font-medium">psutil process-tree + Docker containers</span></div>
            <div><span className="text-zinc-400 font-medium block text-[11px] uppercase tracking-wider">Security</span><span className="text-zinc-800 font-medium">Zero-Trust Secret Guard + command classifier</span></div>
          </div>
          <div className="bg-zinc-50/80 rounded-xl border border-zinc-200/90 p-4 mb-4 flex flex-col items-center gap-2.5">
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 sm:gap-3 justify-center">
              <div className="bg-white border border-zinc-200 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-zinc-800 flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-zinc-500" /> Execute</div>
              <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0" />
              <div className="bg-white border border-zinc-200 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-zinc-800 flex items-center gap-1.5"><ShieldCheck className="w-3.5 h-3.5 text-zinc-500" /> Run Tests</div>
              <ChevronRight className="w-4 h-4 text-emerald-500 shrink-0" />
              <div className="bg-white border border-zinc-200 px-3 py-1.5 rounded-lg text-[12px] font-semibold text-zinc-800 flex items-center gap-1.5"><GitMerge className="w-3.5 h-3.5 text-zinc-500" /> AST Verify</div>
            </div>
            <div className="flex items-center gap-2 text-[11px] font-mono font-semibold">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-white">PASS → Done</span>
              <span className="px-2.5 py-0.5 rounded-full bg-zinc-900 text-white">FAIL → 12-Cat Repair</span>
            </div>
          </div>
          <CmdBlock id="exec-1" cmds={[
            '$ pip install terminal-agent-cli',
            '$ terminal-agent doctor',
            '$ terminal-agent run "Implement JWT auth middleware with pytest tests"',
            '$ terminal-agent resume'
          ]} />
        </section>

        {/* ── 4. AGENTBENCH ── */}
        <section id="eval" className="pt-12 border-t border-zinc-200/80 mb-14 scroll-mt-24">
          <SectionHeader
            step="04"
            stage="EVALUATE"
            title="AgentBench"
            stats="4+ contributors • 830+ PyPI downloads"
            repo="https://github.com/PicadoLabs/agent-bench"
            pkgUrl="https://pypi.org/project/agentbench-core/"
            pkgLabel="PyPI v1.0.0"
          />
          <p className="text-[14.5px] text-zinc-600 leading-relaxed mb-4">
            Provider-agnostic, local-first evaluation platform for coding agents. Benchmarks 12 polyglot tasks, ingests any public GitHub PR into an immutable task, and computes a 5D composite score.
          </p>
          <div className="bg-white border border-zinc-200 rounded-xl overflow-hidden text-[12.5px] mb-4">
            <div className="grid grid-cols-3 bg-zinc-50 border-b border-zinc-200 px-4 py-2 text-zinc-500 font-semibold">
              <div>Dimension</div><div>Weight</div><div>Measures</div>
            </div>
            {[
              ['Correctness', '50%', 'Tests pass + AST contract validates'],
              ['Pass Rate', '25%', 'Percentage of benchmark tasks resolved'],
              ['Quality', '10%', 'Code style, cleanliness & maintainability'],
              ['Efficiency', '10%', 'Token consumption, steps & latency'],
              ['Repair', '5%', 'Autonomous self-healing success rate']
            ].map(([m, w, d], i) => (
              <div key={i} className={`grid grid-cols-3 px-4 py-2 items-center ${i < 4 ? 'border-b border-zinc-100' : ''}`}>
                <div className="text-zinc-800 font-medium">{m}</div>
                <div className="text-emerald-600 font-mono font-semibold">{w}</div>
                <div className="text-zinc-500">{d}</div>
              </div>
            ))}
          </div>
          <CmdBlock id="eval-1" cmds={[
            '$ pip install agentbench-core',
            '$ python agentbench.py doctor',
            '$ python agentbench.py run --benchmark fix-rate-limiter --provider ollama --model qwen2.5-coder:1.5b',
            '$ python agentbench.py ingest --pr https://github.com/org/repo/pull/123'
          ]} />
        </section>

        {/* ── QUICKSTART ── */}
        <section id="quickstart" className="pt-12 border-t border-zinc-200/80 scroll-mt-24">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold text-emerald-600 uppercase tracking-widest mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            5-Minute Setup
          </div>
          <h2 className="text-2xl font-bold text-zinc-900 tracking-tight mb-3">Full Pipeline Quickstart</h2>
          <p className="text-[14.5px] text-zinc-600 leading-relaxed mb-4">
            Install all four tools globally and run the end-to-end verified pipeline locally.
          </p>
          <CmdBlock id="qs-1" cmds={[
            '# 1. Install packages',
            '$ npm install -g build-with-ai',
            '$ pip install model-router-cli terminal-agent-cli agentbench-core',
            '',
            '# 2. Run pipeline',
            '$ npx build-with-ai init',
            '$ modelrouter route "Build a secure token bucket rate limiter in Python"',
            '$ terminal-agent run "Implement token bucket rate limiter with pytest tests"',
            '$ python agentbench.py run --benchmark fix-rate-limiter --provider ollama'
          ]} />
        </section>

      </div>
    </div>
  );
};
