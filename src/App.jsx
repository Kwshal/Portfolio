import React, { useState, useEffect } from 'react';
import './app.css';

const SEED_PROJECTS = [
  {
    id: '1',
    title: 'DevFlow Engine',
    category: 'Web App',
    status: 'LIVE',
    featured: true,
    tagline: 'Local-first Kanban & markdown architecture for solo engineers.',
    description: 'Zero-latency project orchestration featuring CRDT offline sync, vim-style keyboard shortcuts, and instant static export.',
    tech: ['React', 'IndexedDB', 'WebWorkers'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
  {
    id: '2',
    title: 'PulseTrack iOS',
    category: 'Mobile App',
    status: 'BETA',
    featured: false,
    tagline: 'Biometric focus & deep-work timer with haptic feedback.',
    description: 'Cross-platform mobile utility engineered with gesture-driven timers and subtle acoustic soundscapes.',
    tech: ['React Native', 'Reanimated'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
  {
    id: '3',
    title: 'SnapJSON Studio',
    category: 'Web App',
    status: 'LIVE',
    featured: false,
    tagline: 'Browser-native REST & GraphQL payload visualizer.',
    description: 'Inspect nested schemas, diff API responses in real time, and generate typed TypeScript interfaces automatically.',
    tech: ['TypeScript', 'AST', 'CSS Grid'],
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
  },
];

export default function KwshalPortfolio() {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('kwshal_builds');
    return saved ? JSON.parse(saved) : SEED_PROJECTS;
  });
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [active, setActive] = useState(null);
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({
    title: '', category: 'Web App', status: 'LIVE', featured: false,
    tagline: '', description: '', tech: '', liveUrl: '', repoUrl: ''
  });

  useEffect(() => {
    localStorage.setItem('kwshal_builds', JSON.stringify(projects));
  }, [projects]);

  // Tracks cursor coordinates per card to drive the radial spotlight glow
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - rect.top}px`);
  };

  const handlePublish = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const entry = {
      ...form,
      id: Date.now().toString(),
      tech: form.tech ? form.tech.split(',').map((s) => s.trim()).filter(Boolean) : ['React'],
    };
    setProjects([entry, ...projects]);
    setForm({ title: '', category: 'Web App', status: 'LIVE', featured: false, tagline: '', description: '', tech: '', liveUrl: '', repoUrl: '' });
    setAdding(false);
  };

  const visible = projects.filter((p) =>
    (filter === 'All' || p.category === filter) &&
    (p.title + p.tagline + p.tech.join(' ')).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="kw-shell">
      <div className="kw-ambient-grid" aria-hidden="true" />

      <header className="kw-nav">
        <a href="#top" className="kw-brand">
          <svg width="26" height="26" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="currentColor" />
            <path d="M10 8V24M10 16L18 8M13.5 12.5L21 24" stroke="#07090e" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Kwshal</span>
        </a>

        <div className="kw-telemetry">
          <span className="kw-pulse" />
          <span>SHIPPING APPS &amp; WEBS // {projects.length} DEPLOYED</span>
        </div>

        <button className="kw-btn kw-btn-primary" onClick={() => setAdding(true)}>
          + Deploy Build
        </button>
      </header>

      <main className="kw-container">
        <section className="kw-hero">
          <p className="kw-eyebrow">INDEPENDENT SOFTWARE STUDIO</p>
          <h1>Crafting Web apps</h1>
          <p className="kw-lead">
            A curated index of production web tools, experiments, and mobile applications engineered by Kwshal.
          </p>
        </section>

        <div className="kw-controls">
          <div className="kw-tabs">
            {['All', 'Web App', 'Mobile App'].map((tab) => (
              <button
                key={tab}
                className={`kw-tab ${filter === tab ? 'is-active' : ''}`}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <input
            className="kw-search"
            placeholder="Filter by name or stack..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <section className="kw-bento">
          {visible.map((p) => (
            <article
              key={p.id}
              onClick={() => setActive(p)}
              onMouseMove={handlePointerMove}
              className={`kw-card ${p.featured ? 'kw-card-featured' : ''}`}
            >
              <div className="kw-card-top">
                <span className="kw-cat">{p.category}</span>
                <span className={`kw-badge kw-badge-${p.status.toLowerCase()}`}>{p.status}</span>
              </div>

              <div className="kw-card-body">
                <h3>{p.title}</h3>
                <p>{p.tagline}</p>
              </div>

              <div className="kw-card-foot">
                <div className="kw-tags">
                  {p.tech.map((t) => <span key={t}>{t}</span>)}
                </div>
                <span className="kw-arrow">↗</span>
              </div>
            </article>
          ))}
        </section>
      </main>

      {(active || adding) && (
        <div className="kw-backdrop" onClick={() => { setActive(null); setAdding(false); }}>
          {active && (
            <div className="kw-modal" onClick={(e) => e.stopPropagation()}>
              <div className="kw-card-top">
                <span className="kw-cat">{active.category}</span>
                <span className={`kw-badge kw-badge-${active.status.toLowerCase()}`}>{active.status}</span>
              </div>
              <h2>{active.title}</h2>
              <p className="kw-modal-desc">{active.description || active.tagline}</p>
              <div className="kw-tags" style={{ marginBottom: '24px' }}>
                {active.tech.map((t) => <span key={t}>{t}</span>)}
              </div>
              <div className="kw-modal-actions">
                {active.liveUrl && <a href={active.liveUrl} target="_blank" rel="noreferrer" className="kw-btn kw-btn-primary">Launch App ↗</a>}
                {active.repoUrl && <a href={active.repoUrl} target="_blank" rel="noreferrer" className="kw-btn kw-btn-ghost">Source Code</a>}
                <button className="kw-btn kw-btn-ghost" onClick={() => setActive(null)}>Close</button>
              </div>
            </div>
          )}

          {adding && (
            <form className="kw-modal kw-form" onSubmit={handlePublish} onClick={(e) => e.stopPropagation()}>
              <h3>Deploy New Project</h3>
              <input required placeholder="Project Name" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
              <div className="kw-row">
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                  <option value="Web App">Web App</option>
                  <option value="Mobile App">Mobile App</option>
                </select>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                  <option value="LIVE">LIVE</option>
                  <option value="BETA">BETA</option>
                  <option value="WIP">WIP</option>
                </select>
              </div>
              <input required placeholder="One-line pitch" value={form.tagline} onChange={(e) => setForm({ ...form, tagline: e.target.value })} />
              <textarea rows={2} placeholder="Technical overview..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              <input placeholder="Stack (comma separated: React, Node, Swift)" value={form.tech} onChange={(e) => setForm({ ...form, tech: e.target.value })} />
              <div className="kw-row">
                <input placeholder="Live URL (https://...)" value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} />
                <input placeholder="GitHub URL (https://...)" value={form.repoUrl} onChange={(e) => setForm({ ...form, repoUrl: e.target.value })} />
              </div>
              <label className="kw-check">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
                <span>Feature as wide Bento card</span>
              </label>
              <div className="kw-modal-actions">
                <button type="submit" className="kw-btn kw-btn-primary">Publish Build</button>
                <button type="button" className="kw-btn kw-btn-ghost" onClick={() => setAdding(false)}>Cancel</button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
