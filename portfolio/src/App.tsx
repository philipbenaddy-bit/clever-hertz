// portfolio/src/App.tsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Code, Layout, PieChart, Database, Server, Shield, ArrowUpRight, CheckCircle2, Phone, Mail, Globe } from 'lucide-react';
import { TextScramble } from './components/TextScramble';
import { TechSphere } from './components/TechSphere';
import { Terminal } from './components/Terminal';
import { CinematicHero } from './components/CinematicHero';
import './index.css';

const LogoSVG: React.FC = () => {
  return (
    <svg width="28" height="28" viewBox="0 0 100 100" style={{ display: 'block' }}>
      {/* Outer Shield */}
      <motion.path
        d="M 50,15 L 85,25 L 85,55 C 85,75 50,90 50,90 C 50,90 15,75 15,55 L 15,25 Z"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut" }}
      />
      {/* Monogram PBA */}
      <motion.path
        d="M 28,38 L 28,62 M 28,38 C 38,38 39,41 39,47 C 39,53 35,52 28,52 M 46,38 L 46,62 M 46,38 C 55,38 56,41 56,47 C 56,51 51,51 46,51 M 46,51 C 56,51 57,55 57,59 C 57,62 51,62 46,62 M 63,62 L 68,38 L 73,62 M 65,53 L 71,53"
        fill="none"
        stroke="var(--text)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.4 }}
      />
      {/* Interactive Core Dot */}
      <motion.circle
        cx="50"
        cy="90"
        r="4"
        fill="var(--accent)"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
      />
    </svg>
  );
};

const BrandTextSVG: React.FC = () => {
  return (
    <svg width="150" height="20" viewBox="0 0 150 20" style={{ display: 'block' }}>
      <motion.text
        x="0"
        y="15"
        fill="transparent"
        stroke="var(--text)"
        strokeWidth="0.8"
        fontFamily='"JetBrains Mono", monospace'
        fontWeight="700"
        fontSize="12.5"
        letterSpacing="0.05em"
        initial={{ strokeDasharray: 300, strokeDashoffset: 300, fill: "transparent" }}
        animate={{ strokeDashoffset: 0, fill: "var(--text)" }}
        transition={{ 
          strokeDashoffset: { duration: 1.8, ease: "easeInOut" },
          fill: { delay: 1.4, duration: 0.6, ease: "easeOut" }
        }}
      >
        PHILIP BEN-ADDY
      </motion.text>
    </svg>
  );
};

const App = () => {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    if (theme === 'light') {
      document.body.classList.add('light-mode');
    } else {
      document.body.classList.remove('light-mode');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const handleSpotlightMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const grid = e.currentTarget;
    const cards = grid.querySelectorAll('.spot-card');
    cards.forEach(card => {
      const rect = (card as HTMLElement).getBoundingClientRect();
      (card as HTMLElement).style.setProperty('--mx', `${e.clientX - rect.left}px`);
      (card as HTMLElement).style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  };

  const handleTiltMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    card.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) scale(1.01)`;
    
    const spot = card.querySelector('.spotlight') as HTMLElement;
    if (spot) {
      spot.style.opacity = '1';
      spot.style.background = `radial-gradient(circle 250px at ${e.clientX - rect.left}px ${e.clientY - rect.top}px, rgba(var(--accent-rgb), 0.08) 0%, transparent 70%)`;
    }
  };

  const handleTiltLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg) scale(1)';
    const spot = card.querySelector('.spotlight') as HTMLElement;
    if (spot) spot.style.opacity = '0';
  };

  return (
    <>
      <div className="bg-ambient">
        <div className="ambient-blob blob-1"></div>
        <div className="ambient-blob blob-2"></div>
      </div>

      <motion.nav 
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="navbar" 
        style={{ position: 'fixed', width: '100%', top: 0, zIndex: 50, background: 'var(--glass-bg)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--glass-border)' }}
      >
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '70px' }}>
          <a href="#" style={{ fontFamily: '"JetBrains Mono", monospace', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text)', textDecoration: 'none' }}>
            <LogoSVG />
            <BrandTextSVG />
          </a>
          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
            <motion.button aria-label="Toggle theme" onClick={toggleTheme} whileHover={{ rotate: 180, scale: 1.1 }} whileTap={{ scale: 0.9 }} transition={{ type: 'spring', stiffness: 300, damping: 15 }} style={{ width: '38px', height: '38px', borderRadius: '50%', border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </motion.button>
            <motion.a href="#contact" whileHover={{ scale: 1.06, background: 'var(--accent)', color: 'var(--bg)' }} whileTap={{ scale: 0.95 }} transition={{ type: 'spring', stiffness: 400, damping: 20 }} style={{ padding: '8px 18px', fontSize: '13px', fontWeight: 500, borderRadius: '8px', border: '1px solid var(--accent)', color: 'var(--accent)' }}>Connect</motion.a>
          </div>
        </div>
      </motion.nav>

      {/* Cinematic Hero */}
      <CinematicHero />

      {/* Security Philosophy & Terminal */}
      <section id="philosophy" className="section-padding" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <motion.div
          className="container"
          initial={{ opacity: 0, rotateX: 12, y: 60, scale: 0.97 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "top center" }}
        >
          <div className="grid-2" style={{ alignItems: 'center' }}>
            <div>
              <motion.span className="section-tag" whileHover={{ letterSpacing: '0.25em', color: 'var(--text)' }} transition={{ duration: 0.3 }}>00 / Core Philosophy</motion.span>
              <h2 className="section-title" style={{ marginBottom: '24px' }}><TextScramble text="Secure by Design." trigger="scroll" /></h2>
              <p style={{ color: 'var(--muted)', fontSize: '16px', lineHeight: 1.6, marginBottom: '24px' }}>
                As an IT Manager turned Front-End Engineer, I don't just build interfaces; I engineer secure gateways. Leveraging my background in <strong>network forensics (Wireshark, Nmap)</strong> and <strong>vulnerability management (SIEM, Nessus)</strong>, I integrate security protocols directly into the application lifecycle.
              </p>
              <ul style={{ listStyle: 'none', color: 'var(--text)' }}>
                <motion.li whileHover={{ x: 8, color: 'var(--accent)' }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} style={{ cursor: 'default', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <CheckCircle2 color="var(--accent)" size={20} /> Zero-Trust architecture in frontend state management.
                </motion.li>
                <motion.li whileHover={{ x: 8, color: 'var(--accent)' }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} style={{ cursor: 'default', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <CheckCircle2 color="var(--accent)" size={20} /> Proactive CORS, CSRF, and XSS mitigation.
                </motion.li>
                <motion.li whileHover={{ x: 8, color: 'var(--accent)' }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} style={{ cursor: 'default', display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                  <CheckCircle2 color="var(--accent)" size={20} /> GDPR-compliant data persistence and cookie structures.
                </motion.li>
              </ul>
            </div>
            <div>
              <Terminal />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Expertise & Tech Sphere */}
      <section id="expertise" className="section-padding">
        <motion.div
          className="container"
          initial={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "top center" }}
        >
          <div className="section-header" style={{ textAlign: 'center' }}>
            <motion.span className="section-tag" whileHover={{ letterSpacing: '0.25em', color: 'var(--text)' }} transition={{ duration: 0.3 }}>01 / Skill matrix</motion.span>
            <h2 className="section-title"><TextScramble text="Technical Ecosystem" trigger="scroll" /></h2>
          </div>
          
          <div style={{ marginBottom: '60px' }}>
            <TechSphere />
          </div>

          <div className="spot-grid" onMouseMove={handleSpotlightMove} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1px', background: 'var(--border)', borderRadius: '20px', overflow: 'hidden' }}>
            {[
              { title: 'Frameworks & Runtimes', icon: Code, items: ['Vue.js (Component Architecture)', 'Next.js 15 (App Router)', 'React 19 & TypeScript 5', 'Vanilla JavaScript (ES5/ES6+)'] },
              { title: 'Front-End & UI Design', icon: Layout, items: ['HTML5, SCSS, Tailwind CSS 3', 'Glassmorphism & Theming', 'Radix UI & shadcn-style systems', 'Responsive Grid Architecture'] },
              { title: 'Interactive & Canvas', icon: PieChart, items: ['HTML5 Canvas API (Charting)', 'GPU-Accelerated Rendering', 'CSS3 Keyframes & Transforms', 'Framer Motion 10'] },
              { title: 'Data & REST APIs', icon: Database, items: ['Axios & Native Fetch API', 'TanStack Table v8', 'Large Dataset Pagination', 'CORS & Error handling'] },
              { title: 'Systems & Networks', icon: Server, items: ['Linux (RHEL, Ubuntu)', 'Windows Server Administration', 'Docker-ready Environments', 'cPanel, DNS, SSL & Email'] },
              { title: 'Security & Forensics', icon: Shield, items: ['SIEM (Splunk, QRadar)', 'Nessus, Nmap & Wireshark', 'FireEye, TCP/IP Security', 'OSI Network Layer Auditing'] }
            ].map((skill, i) => (
              <motion.div key={i} className="spot-card" whileHover={{ y: -6, borderColor: 'var(--accent)' }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} style={{ background: 'var(--surface)', padding: '40px 32px', position: 'relative', overflow: 'hidden', border: '1px solid transparent', cursor: 'default' }}>
                <div style={{ color: 'var(--muted)', opacity: 0.3, fontSize: '12px', position: 'absolute', top: '24px', right: '24px', fontFamily: '"JetBrains Mono", monospace' }}>0{i + 1}</div>
                <motion.div whileHover={{ rotate: 12, scale: 1.15 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }} style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(var(--accent-rgb), 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)', marginBottom: '24px' }}>
                  <skill.icon size={24} />
                </motion.div>
                <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '12px' }}><TextScramble text={skill.title} trigger="hover" /></h3>
                <ul style={{ listStyle: 'none' }}>
                  {skill.items.map((item, j) => (
                    <motion.li key={j} whileHover={{ x: 6, color: 'var(--text)' }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} style={{ cursor: 'default', fontSize: '13px', color: 'var(--muted)', display: 'flex', gap: '8px', marginBottom: '8px', alignItems: 'center' }}>
                      <span style={{ width: '4px', height: '4px', background: 'var(--accent)', borderRadius: '50%' }} /> {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Experience Timeline */}
      <section id="experience" className="section-padding" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <motion.div
          className="container"
          initial={{ opacity: 0, rotateX: 12, y: 60, scale: 0.97 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "top center" }}
        >
          <div className="section-header">
            <motion.span className="section-tag" whileHover={{ letterSpacing: '0.25em', color: 'var(--text)' }} transition={{ duration: 0.3 }}>02 / Professional Timeline</motion.span>
            <h2 className="section-title"><TextScramble text="Work Experience" trigger="scroll" /></h2>
          </div>
          
          <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
            <div style={{ position: 'absolute', top: 0, left: '30px', width: '2px', height: '100%', background: 'var(--border)' }}></div>
            
            {[
              { date: 'April 2024 - Present', company: 'Accolm, Stockholm, Sweden (Remote)', role: 'Front-End Engineer', desc: 'Architected and developed a comprehensive Vue.js-based customer management dashboard featuring 8+ interactive, draggable widgets and real-time data visualization.', bullets: ['Reduced layout shifts and optimized page rendering by implementing strict modular Vue.js component architecture across 15+ feature-rich pages.', 'Engineered secure RESTful API integrations with Axios, enforcing strict CORS handling and error fallback mechanisms.', 'Built advanced CRUD interfaces with modal-based states for products, companies, and system maintenance.'] },
              { date: 'Sept 2022 - Aug 2023', company: 'Anyit Solutions GH. Limited (Remote)', role: 'Front-End Engineer', desc: 'Managed hosting infrastructure and developed corporate websites, translating client business requirements into performant front-end code.', bullets: ['Executed zero-downtime website migrations and updates, guaranteeing 99.9% uptime and preserving SEO rankings.', 'Provisioned secure mail pipelines (POP/IMAP/SMTP) and resolved synchronization/authentication vulnerabilities.', 'Administered hosting environments through cPanel, configuring custom domains, strict DNS records, and SSL certificates.'] },
              { date: 'July 2018 - Sep 2022', company: 'Medjay Limited, Arlington, Virginia (Hybrid)', role: 'IT Manager', desc: 'Led a development team focused on designing, building, and deploying digital library systems in local server environments.', bullets: ['Directed front-end development of the digital library application utilizing JavaScript and Vue.js.', 'Designed secure, branded hotspot login portals for MikroTik routers, integrating authentication flows via RouterOS.', 'Optimized login latency across cross-browser layouts to improve network throughput and client onboarding success.'] }
            ].map((job, i) => (
              <motion.div key={i} whileHover={{ x: 8 }} transition={{ type: 'spring', stiffness: 200, damping: 20 }} style={{ cursor: 'default', position: 'relative', paddingLeft: '80px', marginBottom: i === 2 ? 0 : '60px' }}>
                <div className="timeline-dot" style={{ position: 'absolute', left: '21px', top: '8px', width: '20px', height: '20px', borderRadius: '50%', background: 'var(--bg)', border: '2px solid var(--accent)', zIndex: 2 }}></div>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', marginBottom: '12px' }}>
                  <motion.span whileHover={{ scale: 1.05 }} style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '12px', color: 'var(--accent)', background: 'var(--accent-glow)', padding: '4px 10px', borderRadius: '100px' }}>{job.date}</motion.span>
                  <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--muted)' }}>{job.company}</span>
                </div>
                <h3 style={{ fontSize: '22px', fontWeight: 700, marginBottom: '12px' }}>{job.role}</h3>
                <p style={{ fontSize: '15px', color: 'var(--muted)', marginBottom: '16px' }}>{job.desc}</p>
                <ul style={{ listStyle: 'none' }}>
                  {job.bullets.map((bullet, j) => (
                    <motion.li key={j} whileHover={{ x: 6, color: 'var(--text)' }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} style={{ cursor: 'default', fontSize: '14px', color: 'var(--muted)', marginBottom: '10px', display: 'flex', gap: '8px' }}>
                      <span style={{ color: 'var(--accent)' }}>→</span> {bullet}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Projects */}
      <section id="projects" className="section-padding">
        <motion.div
          className="container"
          initial={{ opacity: 0, rotateX: 12, y: 60, scale: 0.97 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "top center" }}
        >
          <div className="section-header">
            <motion.span className="section-tag" whileHover={{ letterSpacing: '0.25em', color: 'var(--text)' }} transition={{ duration: 0.3 }}>03 / Case Studies</motion.span>
            <h2 className="section-title"><TextScramble text="Personal Projects" trigger="scroll" /></h2>
          </div>
          
          <div className="grid-2">
            {[
              { year: '2026 / Zero-Dependency Platform', title: 'DRESNR — Financial Hub', desc: 'A full-featured financial intelligence dashboard constructed entirely from scratch using pure HTML, CSS, and Vanilla JavaScript with no external framework overhead.', tags: ['Vanilla JS', 'Canvas API', '3D Transforms', 'REST Fallbacks'], features: ['Custom charting engine via requestAnimationFrame', 'Multi-source API integration with fallback recovery', 'Real-time stock ticker with GPU-optimized rendering', 'GDPR-compliant AdSense & Cookie management'], link: '#' },
              { year: '2025 / Corporate Portal', title: 'i2 Communications', desc: 'Full corporate site design and deployment for a multi-national BPO/BPM firm operating across Ghana, Kenya, Egypt, and South Africa.', tags: ['HTML5 / SCSS', 'Flexbox Grid', 'SEO Audit', 'DNS/SSL Lock'], features: ['Structured 5 core service catalogs', 'Deployed and optimized live at i2comms.org', 'Highly responsive multi-section layouts'], link: 'https://i2comms.org' }
            ].map((proj, i) => (
              <div key={i} onMouseMove={handleTiltMove} onMouseLeave={handleTiltLeave} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '40px', position: 'relative', overflow: 'hidden', transformStyle: 'preserve-3d', transition: 'transform 0.15s ease-out, border-color 0.3s' }}>
                <div className="spotlight" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0, transition: 'opacity 0.3s', borderRadius: '16px', zIndex: 1 }}></div>
                <div style={{ position: 'relative', zIndex: 2 }}>
                  <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '12px', color: 'var(--accent)', marginBottom: '16px', display: 'block' }}>{proj.year}</span>
                  <h3 style={{ fontSize: '24px', fontWeight: 700, marginBottom: '12px' }}><TextScramble text={proj.title} trigger="hover" /></h3>
                  <p style={{ fontSize: '14px', color: 'var(--muted)', marginBottom: '24px', lineHeight: 1.6 }}>{proj.desc}</p>
                  
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
                    {proj.tags.map((tag, j) => (
                      <motion.span key={j} whileHover={{ scale: 1.1, background: 'var(--accent)', color: 'var(--bg)' }} transition={{ type: 'spring', stiffness: 400, damping: 20 }} style={{ cursor: 'default', fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', background: 'var(--border)', padding: '4px 10px', borderRadius: '6px', color: 'var(--text)' }}>{tag}</motion.span>
                    ))}
                  </div>
                  
                  <ul style={{ listStyle: 'none', marginBottom: '24px', fontSize: '13px', color: 'var(--muted)' }}>
                    {proj.features.map((feat, j) => (
                      <motion.li key={j} whileHover={{ x: 6 }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} style={{ cursor: 'default', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}><CheckCircle2 size={14} color="var(--accent)" /> {feat}</motion.li>
                    ))}
                  </ul>
                  
                  <motion.a href={proj.link} target="_blank" rel="noopener noreferrer" whileHover={{ x: 8, gap: '14px' }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} style={{ fontSize: '14px', fontWeight: 600, color: 'var(--accent)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                    View Project <ArrowUpRight size={16} />
                  </motion.a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Education & Certifications Section */}
      <section id="education" className="section-padding" style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)' }}>
        <motion.div
          className="container"
          initial={{ opacity: 0, rotateX: 12, y: 60, scale: 0.97 }}
          whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
          viewport={{ once: false, amount: 0.15 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ transformOrigin: "top center" }}
        >
          <div className="section-header">
            <motion.span className="section-tag" whileHover={{ letterSpacing: '0.25em', color: 'var(--text)' }} transition={{ duration: 0.3 }}>04 / Credentials</motion.span>
            <h2 className="section-title"><TextScramble text="Education & Certs" trigger="scroll" /></h2>
          </div>
          
          <div className="grid-2">
            <motion.div whileHover={{ y: -4, borderColor: 'var(--accent)' }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} style={{ background: 'var(--bg)', border: '1px solid var(--border)', borderRadius: '16px', padding: '40px' }}>
              <span className="section-tag" style={{ marginBottom: '8px' }}>Degree</span>
              <h3 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>Bachelor of Science in Computer Software Engineering</h3>
              <p style={{ fontSize: '15px', color: 'var(--muted)', marginBottom: '16px' }}>The Ghana-India Kofi Annan Centre of Excellence in ICT (AITI-KACE)</p>
              <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '12px', color: 'var(--accent)' }}>May 2017 - August 2021</span>
            </motion.div>

            <motion.div whileHover={{ y: -4, borderColor: 'var(--accent)' }} transition={{ type: 'spring', stiffness: 300, damping: 25 }} style={{ background: 'linear-gradient(135deg, var(--bg), rgba(var(--accent-rgb), 0.03))', border: '1px solid var(--border)', borderRadius: '16px', padding: '40px' }}>
              <span className="section-tag" style={{ marginBottom: '16px' }}>Security Clearances</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <motion.div whileHover={{ rotate: 12, scale: 1.1 }} transition={{ type: 'spring', stiffness: 400, damping: 15 }} style={{ width: '44px', height: '44px', borderRadius: '10px', background: 'rgba(var(--accent-rgb), 0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent)' }}>
                  <Shield size={20} />
                </motion.div>
                <div>
                  <h4 style={{ fontSize: '16px', fontWeight: 600 }}>CompTIA Security+</h4>
                  <p style={{ fontSize: '13px', color: 'var(--muted)' }}>Computing Technology Industry Association</p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Contact CTA & Footer Group */}
      <section id="contact" className="section-padding" style={{ background: 'linear-gradient(180deg, var(--bg), var(--surface))', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', minHeight: '100vh', justifyContent: 'space-between', paddingBottom: 0 }}>
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', width: '100%' }}>
          <motion.div
            className="container"
            initial={{ opacity: 0, rotateX: 12, y: 60, scale: 0.97 }}
            whileInView={{ opacity: 1, rotateX: 0, y: 0, scale: 1 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: "top center", width: '100%' }}
          >
            <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '24px', padding: '80px 40px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(var(--accent-rgb), 0.08) 0%, transparent 70%)', zIndex: 1 }}></div>
              
              <div style={{ position: 'relative', zIndex: 2, maxWidth: '600px', margin: '0 auto' }}>
                <motion.span className="section-tag" whileHover={{ letterSpacing: '0.25em', color: 'var(--text)' }} transition={{ duration: 0.3 }}>05 / Encryption Decoded</motion.span>
                <h2 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, letterSpacing: '-0.03em', marginBottom: '16px' }}>Ready to initiate your next secure frontend pipeline?</h2>
                <p style={{ color: 'var(--muted)', fontSize: '16px', marginBottom: '40px' }}>I'm currently available for international roles, frontend contracts, and full-time remote opportunities. Let's build something secure, responsive, and beautiful.</p>
                
                <div className="magnetic-btn-wrap" style={{ display: 'inline-block' }}>
                  <motion.a href="mailto:philipbenaddy@gmail.com" whileHover={{ scale: 1.05, boxShadow: '0 8px 40px var(--accent-glow)' }} whileTap={{ scale: 0.97 }} style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', padding: '18px 40px', background: 'var(--accent)', color: 'var(--bg)', fontSize: '16px', fontWeight: 600, borderRadius: '14px', boxShadow: '0 4px 20px var(--accent-glow)', transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)' }}>
                    philipbenaddy@gmail.com <Mail size={18} />
                  </motion.a>
                </div>

                <motion.div whileHover={{ scale: 1.05 }} style={{ marginTop: '32px', fontFamily: '"JetBrains Mono", monospace', fontSize: '14px', color: 'var(--accent)', display: 'flex', justifyContent: 'center', gap: '8px', alignItems: 'center' }}>
                  <Phone size={14} /> +233-55-385-5459
                </motion.div>

                <div style={{ marginTop: '60px', display: 'flex', justifyContent: 'center', gap: '24px' }}>
                  <motion.a href="#" whileHover={{ y: -3, borderColor: 'var(--accent)', color: 'var(--accent)' }} transition={{ type: 'spring', stiffness: 300, damping: 20 }} style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '13px', color: 'var(--muted)', border: '1px solid var(--border)', padding: '8px 18px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}><Globe size={14} /> LinkedIn</motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <footer style={{ borderTop: '1px solid var(--border)', padding: '40px 0', background: 'var(--bg)', width: '100%', marginTop: '40px' }}>
          <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
            <div style={{ fontSize: '13px', color: 'var(--muted)' }}>&copy; 2026 Philip Ben-Addy. Designed for security & performance.</div>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '14px', fontWeight: 700 }}>VITE // REACT // THREE.JS</div>
          </div>
        </footer>
      </section>
    </>
  );
};

export default App;
