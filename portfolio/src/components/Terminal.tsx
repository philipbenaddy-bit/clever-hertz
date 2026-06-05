// portfolio/src/components/Terminal.tsx
import React, { useState, useEffect, useRef } from 'react';

const INITIAL_COMMANDS = [
  { cmd: '> init --secure-protocol', delay: 800, output: 'Initializing encrypted session...' },
  { cmd: '> load profile --user="Philip Ben-Addy"', delay: 1200, output: '[OK] Profile loaded. Clearance: CompTIA Security+' },
  { cmd: '> execute system.audit()', delay: 1000, output: '0 vulnerabilities found. CLI Active. Type "help" to start.' }
];

export const Terminal: React.FC = () => {
  const [lines, setLines] = useState<{ type: 'cmd' | 'out' | 'sys', text: string }[]>([]);
  const [currentLine, setCurrentLine] = useState('');
  const [cmdIndex, setCmdIndex] = useState(0);
  const [isTyping, setIsTyping] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal to bottom without scrolling window
  useEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
    }
  }, [lines, currentLine]);

  // Trigger auto-run on intersection
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !hasStarted) {
        setHasStarted(true);
        setIsTyping(true);
      }
    }, { threshold: 0.5 });

    const el = document.getElementById('terminal-container');
    if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted]);

  // Initial Typing Sequence
  useEffect(() => {
    if (!isTyping || cmdIndex >= INITIAL_COMMANDS.length) return;

    const command = INITIAL_COMMANDS[cmdIndex];
    let charIndex = 0;

    const typeInterval = setInterval(() => {
      setCurrentLine(command.cmd.substring(0, charIndex + 1));
      charIndex++;

      if (charIndex === command.cmd.length) {
        clearInterval(typeInterval);
        setTimeout(() => {
          setLines(prev => [...prev, { type: 'cmd', text: command.cmd }, { type: 'out', text: command.output }]);
          setCurrentLine('');
          setCmdIndex(prev => prev + 1);
        }, command.delay);
      }
    }, 30);

    return () => clearInterval(typeInterval);
  }, [isTyping, cmdIndex]);

  // Handle Interactive Input Command Execution
  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = inputVal.trim().toLowerCase();
    if (!cleanInput) return;

    const newLines = [...lines, { type: 'cmd' as const, text: `$ ${inputVal}` }];
    let output = '';

    switch (cleanInput) {
      case 'help':
        output = 'Available commands:\n  help    - Display command reference\n  audit   - Execute frontend security checklist\n  skills  - Print structural tech stack\n  clear   - Purge screen buffer';
        break;
      case 'audit':
        output = 'Executing System Audit...\n[PASS] CORS Policy Header configuration active.\n[PASS] Content-Security-Policy (CSP) locked.\n[PASS] LocalStorage isolated from Cross-Site Scripting (XSS).\n[PASS] 60fps canvas render loop optimized. Memory leaks: 0.';
        break;
      case 'skills':
        output = 'Ecosystem Spectrum:\n  ├─ Core: React 19, Vue.js (v3), Next.js 15, Vanilla JS\n  ├─ UI: TailwindCSS, SCSS, Framer Motion, WebGL\n  └─ Security: CompTIA Security+, Forensics (Wireshark, Nmap)';
        break;
      case 'clear':
        setLines([]);
        setInputVal('');
        return;
      default:
        output = `Command not recognized: "${inputVal}". Type "help" for a manual list.`;
    }

    setLines([...newLines, { type: 'out', text: output }]);
    setInputVal('');
  };

  const focusInput = () => {
    if (cmdIndex >= INITIAL_COMMANDS.length) {
      inputRef.current?.focus();
    }
  };

  return (
    <div 
      id="terminal-container"
      onClick={focusInput}
      style={{
        background: '#0a0a0b',
        border: '1px solid var(--border)',
        borderRadius: '12px',
        overflow: 'hidden',
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '13px',
        lineHeight: 1.6,
        boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
        cursor: cmdIndex >= INITIAL_COMMANDS.length ? 'text' : 'default'
      }}
    >
      <div style={{ display: 'flex', gap: '6px', padding: '12px 16px', background: '#111114', borderBottom: '1px solid var(--border)' }}>
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ff5f56' }} />
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#ffbd2e' }} />
        <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#27c93f' }} />
        <div style={{ marginLeft: 'auto', color: 'var(--muted)', fontSize: '11px' }}>guest@secops:~$</div>
      </div>
      
      <div ref={scrollContainerRef} style={{ padding: '24px', minHeight: '270px', maxHeight: '360px', overflowY: 'auto', color: 'var(--text)' }}>
        {lines.map((line, i) => (
          <div key={i} style={{ marginBottom: '8px', whiteSpace: 'pre-line', color: line.type === 'out' ? 'var(--muted)' : 'var(--text)' }}>
            {line.text}
          </div>
        ))}
        
        {cmdIndex < INITIAL_COMMANDS.length && hasStarted && (
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <span>{currentLine}</span>
            <span style={{ display: 'inline-block', width: '8px', height: '14px', background: 'var(--accent)', marginLeft: '4px', animation: 'blink 1s step-end infinite' }} />
          </div>
        )}
        
        {cmdIndex >= INITIAL_COMMANDS.length && (
          <form onSubmit={handleCommandSubmit} style={{ display: 'flex', alignItems: 'center' }}>
            <span style={{ color: 'var(--accent)', marginRight: '8px' }}>$</span>
            <input
              ref={inputRef}
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              style={{
                flex: 1,
                background: 'transparent',
                border: 'none',
                outline: 'none',
                color: 'var(--text)',
                fontFamily: 'inherit',
                fontSize: 'inherit'
              }}
              autoComplete="off"
              spellCheck="false"
            />
          </form>
        )}
        <div ref={terminalEndRef} />
      </div>
      <style>{`
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
        #terminal-container::-webkit-scrollbar { width: 6px; }
        #terminal-container::-webkit-scrollbar-thumb { background: var(--border); border-radius: 4px; }
      `}</style>
    </div>
  );
};
