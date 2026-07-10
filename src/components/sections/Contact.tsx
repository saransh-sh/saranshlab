// ============================================================================
// Contact.tsx — Interactive terminal contact page
// ============================================================================

import { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { terminalCommands } from '../../config/content';

interface TerminalLine {
  type: 'input' | 'output' | 'system' | 'ascii' | 'error';
  content: string;
}

const WELCOME_LINES: TerminalLine[] = [
  { type: 'system', content: '╔══════════════════════════════════════════╗' },
  { type: 'system', content: '║   SARANSH SHARMA — TERMINAL v1.0.0      ║' },
  { type: 'system', content: '║   Type "help" to see available commands  ║' },
  { type: 'system', content: '╚══════════════════════════════════════════╝' },
  { type: 'system', content: '' },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const [lines, setLines] = useState<TerminalLine[]>(WELCOME_LINES);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [matrixMode, setMatrixMode] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  const addOutput = useCallback((content: string, type: TerminalLine['type'] = 'output') => {
    const outputLines = content.split('\n').map((line) => ({ type, content: line }));
    setLines((prev) => [...prev, ...outputLines]);
  }, []);

  const processCommand = useCallback(
    (cmd: string) => {
      const trimmed = cmd.trim().toLowerCase();

      // Add input line
      setLines((prev) => [...prev, { type: 'input', content: `$ ${cmd}` }]);

      if (!trimmed) return;

      // Add to history
      setHistory((prev) => [cmd, ...prev]);
      setHistoryIndex(-1);

      // Process commands
      if (trimmed === 'clear') {
        setLines(WELCOME_LINES);
        return;
      }

      if (trimmed === 'email') {
        addOutput('Opening email client...', 'system');
        window.open('mailto:ssaransh.sharmaa@gmail.com', '_blank');
        return;
      }

      if (trimmed === 'linkedin') {
        addOutput('Opening LinkedIn...', 'system');
        window.open('https://www.linkedin.com/in/saransh-sharma281106', '_blank');
        return;
      }

      if (trimmed === 'github') {
        addOutput('Opening GitHub...', 'system');
        window.open('https://github.com/saransh-sh', '_blank');
        return;
      }

      if (trimmed === 'resume') {
        addOutput('Downloading resume...', 'system');
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Saransh_Sharma_Resume.pdf';
        link.click();
        return;
      }

      if (trimmed === 'sudo hire saransh') {
        setLines((prev) => [
          ...prev,
          { type: 'system', content: '' },
          { type: 'system', content: '🔑 Authenticating...' },
        ]);
        setTimeout(() => {
          addOutput('');
          addOutput('  ╔═══════════════════════════════════╗');
          addOutput('  ║                                   ║');
          addOutput('  ║     ✅  ACCESS GRANTED            ║');
          addOutput('  ║                                   ║');
          addOutput('  ║  Saransh has been added to your   ║');
          addOutput('  ║  team. Expect great things. 🚀    ║');
          addOutput('  ║                                   ║');
          addOutput('  ╚═══════════════════════════════════╝');
          addOutput('');
          addOutput('  📧 ssaransh.sharmaa@gmail.com');
          addOutput('  🔗 linkedin.com/in/saransh-sharma281106');
        }, 1000);
        return;
      }

      if (trimmed === 'matrix') {
        setMatrixMode(true);
        addOutput('Entering the Matrix...', 'system');
        setTimeout(() => setMatrixMode(false), 5000);
        return;
      }

      // Check predefined commands
      const response = terminalCommands[trimmed];
      if (response && response !== 'ACCESS_GRANTED' && response !== 'MATRIX_MODE') {
        addOutput(response);
        return;
      }

      // Unknown command
      addOutput(`Command not found: ${cmd}. Type "help" for available commands.`, 'error');
    },
    [addOutput]
  );

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      processCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const newIndex = Math.min(historyIndex + 1, history.length - 1);
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      // Simple tab completion
      const commands = Object.keys(terminalCommands).concat(['clear', 'email', 'linkedin', 'github', 'resume']);
      const match = commands.find((c) => c.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="section">
      <div className="section-inner max-w-3xl mx-auto">
        <motion.div
          className="mb-4 text-xs font-mono uppercase tracking-[0.3em] text-center"
          style={{ color: '#555555' }}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          // Contact
        </motion.div>

        <motion.h2
          className="section-title mb-4 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Get in <span className="gradient-text">Touch</span>
        </motion.h2>

        <motion.p
          className="section-subtitle mb-12 max-w-xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Prefer a terminal? Me too. Try typing a command.
        </motion.p>

        {/* Terminal */}
        <motion.div
          className="terminal relative overflow-hidden"
          initial={{ opacity: 0, y: 30, scale: 0.98 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          onClick={() => inputRef.current?.focus()}
        >
          {/* Matrix rain overlay */}
          {matrixMode && <MatrixRain />}

          {/* Terminal header */}
          <div className="terminal-header">
            <span className="terminal-dot" style={{ background: '#ff5f57' }} />
            <span className="terminal-dot" style={{ background: '#febc2e' }} />
            <span className="terminal-dot" style={{ background: '#28c840' }} />
            <span className="ml-3 text-xs font-mono" style={{ color: '#555555' }}>
              saransh@portfolio ~ %
            </span>
          </div>

          {/* Terminal body */}
          <div ref={bodyRef} className="terminal-body">
            {lines.map((line, i) => (
              <div
                key={i}
                className="terminal-line"
                style={{
                  color:
                    line.type === 'input'
                      ? '#4af2c8'
                      : line.type === 'error'
                      ? '#ff4444'
                      : line.type === 'system'
                      ? '#888888'
                      : '#aaaaaa',
                  fontWeight: line.type === 'input' ? 500 : 400,
                }}
              >
                {line.content}
              </div>
            ))}

            {/* Input line */}
            <div className="flex items-center gap-0">
              <span className="terminal-prompt">$ </span>
              <input
                ref={inputRef}
                type="text"
                className="terminal-input"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                spellCheck={false}
                autoComplete="off"
                aria-label="Terminal command input"
              />
              {!input && <span className="terminal-cursor" />}
            </div>
          </div>
        </motion.div>

        {/* Quick links below terminal */}
        <motion.div
          className="flex items-center justify-center gap-6 mt-8 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <QuickLink label="Email" cmd="email" />
          <QuickLink label="LinkedIn" cmd="linkedin" />
          <QuickLink label="GitHub" cmd="github" />
          <QuickLink label="Resume" cmd="resume" />
        </motion.div>

        {/* Footer */}
        <motion.div
          className="text-center mt-16 text-xs font-mono"
          style={{ color: '#333333' }}
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8 }}
        >
          Designed & Built by Saransh Sharma • {new Date().getFullYear()}
        </motion.div>
      </div>
    </section>
  );
}

// ── Quick Link Button ──────────────────────────────────────────────

function QuickLink({ label, cmd }: { label: string; cmd: string }) {
  const handleClick = () => {
    if (cmd === 'email') window.open('mailto:ssaransh.sharmaa@gmail.com');
    else if (cmd === 'linkedin') window.open('https://www.linkedin.com/in/saransh-sharma281106');
    else if (cmd === 'github') window.open('https://github.com/saransh-sh');
    else if (cmd === 'resume') {
      const a = document.createElement('a');
      a.href = '/resume.pdf';
      a.download = 'Saransh_Sharma_Resume.pdf';
      a.click();
    }
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-2 text-xs font-mono px-4 py-2 rounded-full transition-all duration-300"
      style={{
        color: '#888888',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        background: 'rgba(255, 255, 255, 0.02)',
      }}
    >
      <span style={{ color: '#4af2c8' }}>$</span> {cmd}
    </button>
  );
}

// ── Matrix Rain Easter Egg ─────────────────────────────────────────

function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%^&*()';
    const fontSize = 12;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = new Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#4af2c8';
      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.globalAlpha = Math.random() * 0.5 + 0.2;
        ctx.fillText(char, i * fontSize, drops[i] * fontSize);

        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 33);
    return () => clearInterval(interval);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-20"
      style={{ opacity: 0.4 }}
    />
  );
}
