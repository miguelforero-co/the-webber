'use client';
import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import Scene from './Scene';
import { MODES, PROJECTS, PROFILE, type Mode, type Project } from '@/lib/data';

export default function System() {
  const [entered, setEntered] = useState(false);
  const [mode, setMode] = useState<Mode>('design');
  const [hover, setHover] = useState<Project | null>(null);
  const [open, setOpen] = useState<Project | null>(null);

  const activeMode = MODES.find((m) => m.id === mode)!;
  // re-tint: hovered/open project accent overrides mode signal (Phantom mechanic)
  const accent = open?.accent ?? hover?.accent ?? activeMode.signal;
  const ground = activeMode.ground;

  // push signal to CSS vars (body bg, selection, etc.)
  useEffect(() => {
    const r = document.documentElement;
    r.style.setProperty('--signal', accent);
    r.style.setProperty('--signal-ground', ground);
    gsap.to(document.body, { backgroundColor: ground, duration: 0.9, ease: 'power2.inOut' });
  }, [accent, ground]);

  const projects = PROJECTS.filter((p) => p.mode === mode);

  return (
    <>
      <Scene signal={accent} ground={ground} />
      <Cursor hot={!!hover} label={hover ? (hover.mode === 'builder' ? 'open' : 'view') : ''} />
      {!entered && <Entry onDone={() => setEntered(true)} />}
      {entered && (
        <main className="frame">
          <Chrome mode={mode} setMode={setMode} />
          <Index
            key={mode}
            mode={activeMode.label}
            blurb={activeMode.blurb}
            projects={projects}
            onHover={setHover}
            onOpen={setOpen}
          />
          <Footer />
        </main>
      )}
      {open && <Win project={open} onClose={() => setOpen(null)} />}
      <Styles />
    </>
  );
}

/* ---------------- Entry: brief identity moment ---------------- */
function Entry({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null!);
  useEffect(() => {
    const tl = gsap.timeline({ onComplete: onDone });
    tl.set(root.current, { opacity: 1 })
      .from('.entry-line', { yPercent: 120, opacity: 0, duration: 1.1, stagger: 0.12, ease: 'power3.out' })
      .from('.entry-meta', { opacity: 0, duration: 0.8 }, '-=0.5')
      .to('.entry-line', { letterSpacing: '0.01em', duration: 0.8, ease: 'power2.inOut' }, '-=0.3')
      .to(root.current, { opacity: 0, duration: 0.8, delay: 0.5, ease: 'power2.inOut', pointerEvents: 'none' });
    return () => { tl.kill(); };
  }, [onDone]);
  return (
    <div className="entry" ref={root}>
      <div className="entry-name">
        <div className="entry-clip"><span className="entry-line">Miguel</span></div>
        <div className="entry-clip"><span className="entry-line">Forero</span></div>
      </div>
      <div className="entry-meta mono">PRODUCT DESIGNER &amp; AI BUILDER · BOGOTÁ · SYSTEM v1</div>
    </div>
  );
}

/* ---------------- Chrome: persistent nav + mode rail ---------------- */
function Chrome({ mode, setMode }: { mode: Mode; setMode: (m: Mode) => void }) {
  return (
    <header className="chrome">
      <div className="wm">
        Miguel Forero
        <span className="mono wm-sub">product designer &amp; ai builder</span>
      </div>
      <nav className="rail" role="tablist" aria-label="Modes">
        {MODES.map((m) => (
          <button
            key={m.id}
            role="tab"
            aria-selected={mode === m.id}
            className={`rail-btn ${mode === m.id ? 'on' : ''}`}
            style={{ ['--c' as any]: m.signal }}
            onClick={() => setMode(m.id)}
          >
            <span className="dot" />
            {m.label}
          </button>
        ))}
      </nav>
      <a className="mono chrome-contact" href="mailto:hello@miguelforero.co">contact</a>
    </header>
  );
}

/* ---------------- Index: the work, hover to preview ---------------- */
function Index({ mode, blurb, projects, onHover, onOpen }: {
  mode: string; blurb: string; projects: Project[];
  onHover: (p: Project | null) => void; onOpen: (p: Project) => void;
}) {
  const root = useRef<HTMLDivElement>(null!);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.mode-head > *', { yPercent: 110, opacity: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out' });
      gsap.from('.row', { y: 26, opacity: 0, duration: 0.7, stagger: 0.05, delay: 0.15, ease: 'power3.out' });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section className="index" ref={root}>
      <div className="mode-head">
        <div className="overline mono">{mode} — {projects.length} entries</div>
        <h2 className="mode-title">{blurb}</h2>
      </div>
      <ul className="rows">
        {projects.map((p, i) => (
          <li
            key={p.id}
            className="row"
            data-flip-id={p.id}
            style={{ ['--a' as any]: p.accent }}
            onMouseEnter={() => onHover(p)}
            onMouseLeave={() => onHover(null)}
            onClick={() => onOpen(p)}
            tabIndex={0}
            role="button"
            onKeyDown={(e) => (e.key === 'Enter' ? onOpen(p) : null)}
          >
            <span className="row-i mono">{String(i + 1).padStart(2, '0')}</span>
            <span className="row-title">{p.title}</span>
            <span className="row-role">{p.role}</span>
            <span className="row-tags">{p.tags.map((t) => <em key={t}>{t}</em>)}</span>
            <span className="row-year mono">{p.year}</span>
            {p.status && <span className="row-status mono">{p.status}</span>}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Footer() {
  return (
    <footer className="foot">
      <p className="foot-bio">{PROFILE.bio}</p>
      <div className="foot-links">
        {PROFILE.links.map((l) => (
          <a key={l.label} href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="mono">{l.label} ↗</a>
        ))}
      </div>
    </footer>
  );
}

/* ---------------- Window: single, OS-style, the detail ---------------- */
function Win({ project, onClose }: { project: Project; onClose: () => void }) {
  const back = useRef<HTMLDivElement>(null!);
  const win = useRef<HTMLDivElement>(null!);
  useEffect(() => {
    const src = document.querySelector(`[data-flip-id="${project.id}"]`) as HTMLElement;
    const tl = gsap.timeline();
    if (src) {
      const r = src.getBoundingClientRect();
      gsap.set(win.current, {
        position: 'fixed', left: r.left, top: r.top, width: r.width, height: r.height,
        borderRadius: 8, opacity: 1,
      });
      tl.to(back.current, { opacity: 1, duration: 0.4 }, 0)
        .to(win.current, {
          left: () => Math.max(24, window.innerWidth * 0.12),
          top: () => Math.max(24, window.innerHeight * 0.08),
          width: () => Math.min(window.innerWidth - 48, window.innerWidth * 0.76),
          height: () => window.innerHeight * 0.84,
          borderRadius: 16, duration: 0.7, ease: 'power3.inOut',
        }, 0)
        .from('.win-inner > *', { y: 22, opacity: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out' }, 0.35);
    } else {
      gsap.set(win.current, { opacity: 1 });
    }
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', esc);
    return () => { tl.kill(); window.removeEventListener('keydown', esc); };
  }, [project.id, onClose]);

  return (
    <div className="win-back" ref={back} onClick={onClose}>
      <div className="win" ref={win} onClick={(e) => e.stopPropagation()} style={{ ['--a' as any]: project.accent }}>
        <div className="win-bar">
          <span className="win-dots"><i /><i /><i /></span>
          <span className="mono win-name">{project.title.toLowerCase()} — {project.role}</span>
          <button className="win-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="win-body">
          <div className="win-inner win-text">
            <div className="mono win-year">{project.year}{project.status ? ' · ' + project.status : ''}</div>
            <h3 className="win-title">{project.title}</h3>
            <p className="win-blurb">{project.blurb}</p>
            {project.body.map((b, i) => <p key={i} className="win-p">{b}</p>)}
            <div className="win-tags">{project.tags.map((t) => <em key={t}>{t}</em>)}</div>
            {project.live && <a className="win-live mono" href={project.live}>open the build ↗</a>}
          </div>
          <div className="win-shots">
            {Array.from({ length: project.shots }).map((_, i) => (
              <div className="shot" key={i} style={{
                background: `linear-gradient(${140 + i * 24}deg, ${project.accent}, #141119)`,
              }}>
                <span className="mono shot-label">{project.title} — {String(i + 1).padStart(2, '0')}</span>
              </div>
            ))}
            <div className="shot-note mono">imagery pending · illustration phase</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Custom cursor ---------------- */
function Cursor({ hot, label }: { hot: boolean; label: string }) {
  const el = useRef<HTMLDivElement>(null!);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  useEffect(() => {
    const move = (e: PointerEvent) => { pos.current.tx = e.clientX; pos.current.ty = e.clientY; };
    window.addEventListener('pointermove', move);
    let raf = 0;
    const loop = () => {
      pos.current.x += (pos.current.tx - pos.current.x) * 0.2;
      pos.current.y += (pos.current.ty - pos.current.y) * 0.2;
      if (el.current) el.current.style.transform = `translate(${pos.current.x}px, ${pos.current.y}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => { window.removeEventListener('pointermove', move); cancelAnimationFrame(raf); };
  }, []);
  return <div ref={el} className={`cursor ${hot ? 'hot' : ''}`}><span>{label}</span></div>;
}

/* ---------------- Component styles (scoped to the system) ---------------- */
function Styles() {
  return <style>{CSS}</style>;
}

const CSS = `
.frame { position: relative; z-index: 2; height: 100dvh; display: grid;
  grid-template-rows: auto 1fr auto; padding: clamp(18px,2.4vw,34px); gap: clamp(12px,2vh,28px); }

/* entry */
.entry { position: fixed; inset: 0; z-index: 40; display: grid; place-content: center; text-align: center;
  background: var(--paper); opacity: 0; }
.entry-name { display: grid; }
.entry-clip { overflow: hidden; }
.entry-line { display: inline-block; font-family: var(--display); font-weight: 600;
  font-size: clamp(54px, 13vw, 188px); line-height: 0.92; letter-spacing: -0.03em; }
.entry-meta { margin-top: 22px; opacity: .6; }

/* chrome */
.chrome { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.wm { font-family: var(--display); font-weight: 600; font-size: 18px; line-height: 1; display: grid; gap: 3px; }
.wm-sub { opacity: .5; font-size: 10px; }
.rail { display: flex; gap: 6px; background: #0000000a; border: 1px solid #00000012; border-radius: 100px; padding: 5px; }
.rail-btn { font: inherit; font-size: 14px; border: 0; background: transparent; color: var(--ink);
  padding: 8px 16px; border-radius: 100px; cursor: none; display: flex; align-items: center; gap: 8px;
  opacity: .55; transition: opacity .3s, background .3s; }
.rail-btn .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--c); transform: scale(.7); transition: transform .3s; }
.rail-btn.on { opacity: 1; background: #fff8; }
.rail-btn.on .dot { transform: scale(1); }
.chrome-contact { opacity: .6; }

/* index */
.index { align-self: center; max-width: 1500px; width: 100%; margin: 0 auto; }
.mode-head { margin-bottom: clamp(18px,3vh,40px); max-width: 900px; }
.overline { opacity: .5; margin-bottom: 12px; }
.mode-title { font-size: clamp(26px, 3.4vw, 50px); font-weight: 500; letter-spacing: -0.02em; line-height: 1.04; }
.rows { list-style: none; border-top: 1px solid #00000014; }
.row { display: grid; align-items: center; gap: 18px; padding: clamp(14px,1.8vh,22px) 8px;
  grid-template-columns: 38px 1.4fr 1.3fr 1.4fr auto auto; border-bottom: 1px solid #00000014;
  cursor: none; position: relative; transition: padding-left .4s var(--e-out), color .3s; }
.row::before { content:''; position:absolute; left:0; top:0; bottom:0; width:0; background: var(--a);
  transition: width .4s var(--e-out); }
.row:hover, .row:focus-visible { padding-left: 22px; color: #000; outline: none; }
.row:hover::before { width: 3px; }
.row-i { opacity: .4; }
.row-title { font-family: var(--display); font-size: clamp(20px,2vw,30px); font-weight: 500; }
.row-role { opacity: .6; font-size: 14px; }
.row-tags { display: flex; gap: 6px; flex-wrap: wrap; }
.row-tags em { font-style: normal; font-size: 11px; opacity: .55; border: 1px solid #00000022; padding: 3px 9px; border-radius: 100px; }
.row-year { opacity: .5; }
.row-status { color: var(--a); font-weight: 500; }
@media (max-width: 820px){
  .row { grid-template-columns: 26px 1fr auto; }
  .row-role, .row-tags { display:none; }
}

/* footer */
.foot { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; }
.foot-bio { max-width: 560px; font-size: 14px; opacity: .65; line-height: 1.5; }
.foot-links { display: flex; gap: 18px; }
.foot-links a { opacity: .6; }
.foot-links a:hover { opacity: 1; color: var(--signal); }

/* window */
.win-back { position: fixed; inset: 0; z-index: 50; background: #14111966; backdrop-filter: blur(6px); opacity: 0; }
.win { background: var(--paper-light); overflow: hidden; box-shadow: 0 40px 120px #0003; opacity: 0;
  display: flex; flex-direction: column; }
.win-bar { display: flex; align-items: center; gap: 12px; padding: 12px 16px; border-bottom: 1px solid #00000012;
  background: #fff6; }
.win-dots { display: flex; gap: 7px; }
.win-dots i { width: 11px; height: 11px; border-radius: 50%; background: #00000018; }
.win-dots i:first-child { background: var(--a); }
.win-name { opacity: .55; flex: 1; }
.win-close { margin-left: auto; border: 0; background: transparent; font-size: 15px; cursor: none; opacity: .5; }
.win-close:hover { opacity: 1; }
.win-body { display: grid; grid-template-columns: minmax(280px, 380px) 1fr; flex: 1; overflow: hidden; }
.win-text { padding: clamp(26px,3vw,52px); overflow-y: auto; border-right: 1px solid #00000010; }
.win-year { opacity: .5; margin-bottom: 14px; }
.win-title { font-size: clamp(30px,3.4vw,52px); font-weight: 600; margin-bottom: 14px; }
.win-blurb { font-size: 18px; line-height: 1.45; margin-bottom: 20px; }
.win-p { font-size: 14px; opacity: .7; line-height: 1.6; margin-bottom: 12px; }
.win-tags { display: flex; gap: 7px; flex-wrap: wrap; margin-top: 18px; }
.win-tags em { font-style: normal; font-size: 11px; opacity: .6; border: 1px solid #00000022; padding: 4px 10px; border-radius: 100px; }
.win-live { display: inline-block; margin-top: 22px; color: var(--a); border-bottom: 1px solid var(--a); padding-bottom: 3px; }
.win-shots { overflow-y: auto; padding: clamp(20px,2vw,36px); display: grid; gap: 18px; align-content: start; background: #141119; }
.shot { aspect-ratio: 16/10; border-radius: 10px; display: flex; align-items: flex-end; padding: 16px; position: relative; overflow: hidden; }
.shot-label { color: #ffffffcc; }
.shot-note { color: #ffffff55; text-align: center; padding: 8px; }
@media (max-width: 820px){ .win-body { grid-template-columns: 1fr; } .win-text { border: 0; } }

/* cursor */
.cursor { position: fixed; top: 0; left: 0; z-index: 60; width: 12px; height: 12px; margin: -6px 0 0 -6px;
  border-radius: 50%; background: var(--signal); pointer-events: none; mix-blend-mode: multiply;
  display: grid; place-items: center; transition: width .3s var(--e-out), height .3s var(--e-out), background .3s; }
.cursor.hot { width: 64px; height: 64px; margin: -32px 0 0 -32px; mix-blend-mode: normal; }
.cursor span { font-family: var(--mono); font-size: 10px; text-transform: uppercase; color: #fff; opacity: 0; transition: opacity .3s; letter-spacing: .08em; }
.cursor.hot span { opacity: 1; }
@media (pointer: coarse){ .cursor { display: none; } }
`;
