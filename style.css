/* ===== Design tokens ===== */
:root {
  --bg: #f9fafb;
  --bg-alt: #f1f5f9;
  --text: #111827;
  --muted: #4b5563;
  --accent: #2563eb;
  --accent-dark: #1d4ed8;
  --border: #e5e7eb;
  --card-bg: #ffffff;
  --radius: 8px;
  --max-width: 960px;
  --font: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* { box-sizing: border-box; }

html { scroll-behavior: smooth; }

body {
  margin: 0;
  font-family: var(--font);
  background: var(--bg);
  color: var(--text);
  line-height: 1.6;
}

.container {
  max-width: var(--max-width);
  margin: 0 auto;
  padding: 0 20px;
}

h1, h2, h3, h4 {
  line-height: 1.25;
  margin-top: 0;
}

h1 { font-size: 2rem; }
h2 { font-size: 1.6rem; margin-bottom: 1rem; }
h3 { font-size: 1.2rem; }
h4 { font-size: 1.05rem; color: var(--accent-dark); }

a { color: var(--accent); }
a:hover { color: var(--accent-dark); }

.lead {
  color: var(--muted);
  max-width: 640px;
}

/* ===== Header / Nav ===== */
.site-header {
  position: sticky;
  top: 0;
  background: rgba(249, 250, 251, 0.95);
  backdrop-filter: blur(4px);
  border-bottom: 1px solid var(--border);
  z-index: 100;
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 14px;
  padding-bottom: 14px;
}

.logo {
  font-weight: 700;
  font-size: 1rem;
}
.logo span {
  font-weight: 400;
  color: var(--muted);
}

.site-nav {
  display: flex;
  gap: 18px;
}

.site-nav a {
  text-decoration: none;
  color: var(--text);
  font-size: 0.95rem;
}
.site-nav a:hover { color: var(--accent); }

.nav-toggle {
  display: none;
  background: none;
  border: none;
  font-size: 1.4rem;
  cursor: pointer;
  color: var(--text);
}

/* ===== Sections ===== */
.section {
  padding: 56px 0;
  border-bottom: 1px solid var(--border);
}
.section.alt {
  background: var(--bg-alt);
}

/* ===== Cards ===== */
.card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 20px 24px;
  margin-bottom: 20px;
}

.status-card p { margin: 6px 0; }

.placeholder, .placeholder-list li {
  color: #9ca3af;
  font-style: italic;
}

.edit-hint {
  font-size: 0.85rem;
  margin-top: -8px;
}

.editable {
  outline: none;
  border-radius: 6px;
  padding: 4px 6px;
  margin: -4px -6px;
  transition: background 0.15s ease;
}

.editable:hover {
  background: #f3f4f6;
}

.editable:focus {
  background: #eff6ff;
  box-shadow: 0 0 0 2px var(--accent);
}

.editable.is-empty::before {
  content: attr(data-placeholder);
  color: #9ca3af;
  font-style: italic;
}

/* ===== Study plan / phase timeline ===== */
.phase-timeline {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 24px 0;
}

.phase-card {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-left: 4px solid var(--accent);
  border-radius: var(--radius);
  padding: 20px 24px;
}

.phase-label {
  display: inline-block;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--accent-dark);
  background: #eff6ff;
  padding: 3px 10px;
  border-radius: 999px;
  margin-bottom: 8px;
}

.phase-intro { color: var(--muted); }

.week-block {
  border-top: 1px solid var(--border);
  padding-top: 14px;
  margin-top: 14px;
}
.week-block:first-of-type {
  border-top: none;
  margin-top: 12px;
  padding-top: 0;
}
.week-block p { margin: 6px 0; }

/* ===== Buttons / forms ===== */
.btn {
  background: var(--accent);
  color: #ffffff;
  border: none;
  padding: 10px 18px;
  border-radius: var(--radius);
  font-size: 0.95rem;
  cursor: pointer;
  font-family: var(--font);
}
.btn:hover { background: var(--accent-dark); }

form label {
  display: block;
  font-size: 0.85rem;
  color: var(--muted);
  margin-top: 12px;
  margin-bottom: 4px;
}

input[type="text"], select, textarea {
  width: 100%;
  padding: 9px 12px;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  font-family: var(--font);
  font-size: 0.95rem;
  background: #fff;
  color: var(--text);
}

textarea { resize: vertical; }

form .btn { margin-top: 16px; }

.inline-form {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.inline-form input, .inline-form select {
  width: auto;
  flex: 1 1 160px;
}

/* ===== Task table ===== */
.table-wrap {
  overflow-x: auto;
  margin-bottom: 20px;
}

table {
  width: 100%;
  border-collapse: collapse;
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  overflow: hidden;
}

th, td {
  text-align: left;
  padding: 12px 14px;
  border-bottom: 1px solid var(--border);
  font-size: 0.95rem;
}

th {
  background: var(--bg-alt);
  font-weight: 600;
}

tr:last-child td { border-bottom: none; }

.status-pill {
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
  border: none;
  color: #fff;
}
.status-not-started { background: #9ca3af; }
.status-in-progress { background: #f59e0b; }
.status-done { background: #16a34a; }

.remove-btn {
  background: none;
  border: none;
  color: #ef4444;
  cursor: pointer;
  font-size: 0.85rem;
}

/* ===== Entry lists (log + notes) ===== */
.entry-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.entry-item {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 14px 18px;
}

.entry-meta {
  font-size: 0.82rem;
  color: var(--muted);
  margin-bottom: 6px;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

.entry-tag {
  display: inline-block;
  background: #eff6ff;
  color: var(--accent-dark);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
}

.empty-state {
  color: #9ca3af;
  font-style: italic;
}

/* ===== Resources ===== */
.resource-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.resource-item {
  background: var(--card-bg);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  padding: 16px 20px;
}
.resource-item h3 { margin-bottom: 6px; font-size: 1.05rem; }
.resource-item p { margin: 0; color: var(--muted); }

/* ===== Footer ===== */
.site-footer {
  padding: 30px 0;
  text-align: center;
  color: var(--muted);
  font-size: 0.9rem;
}

/* ===== Responsive ===== */
@media (max-width: 720px) {
  .nav-toggle { display: block; }

  .site-nav {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: var(--bg);
    border-bottom: 1px solid var(--border);
    padding: 10px 20px 16px;
  }
  .site-nav.open { display: flex; }

  h1 { font-size: 1.6rem; }
  .section { padding: 40px 0; }
}
