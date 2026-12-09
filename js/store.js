/* Graphwalk progress, kept in this browser only (localStorage). Everything still works if storage is blocked. */
window.GW = window.GW || {};
{
  const KEY = 'graphwalk.progress.v1';
  const blank = () => ({xp: 0, done: {}, missed: [], days: [], notes: {}});
  let mem = blank();

  try {
    const raw = localStorage.getItem(KEY);
    if (raw) mem = Object.assign(blank(), JSON.parse(raw));
  } catch (e) { /* storage unavailable: progress lasts for this visit only */ }

  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) { /* ignore */ } }
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
  const dayBefore = s => { const [y, m, d] = s.split('-').map(Number); const t = new Date(y, m - 1, d - 1); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; };

  GW.store = {
    get: () => mem,
    isDone: id => !!mem.done[id],
    finish(id, pts) {
      const prev = mem.done[id];
      mem.done[id] = {pts: Math.max(pts, prev ? prev.pts : 0), date: today()};
      mem.xp += Math.max(0, pts - (prev ? prev.pts : 0));   // a replay adds only what beats the best score
      if (!mem.days.includes(today())) mem.days.push(today());
      save();
    },
    addPoints(n) { mem.xp += n; if (!mem.days.includes(today())) mem.days.push(today()); save(); },
    miss(l, e) { if (!mem.missed.some(m => m.l === l && m.e === e)) { mem.missed.push({l, e}); save(); } },
    unmiss(l, e) { mem.missed = mem.missed.filter(m => !(m.l === l && m.e === e)); save(); },
    streak() {
      const set = new Set(mem.days);
      let d = set.has(today()) ? today() : dayBefore(today());
      let n = 0;
      while (set.has(d)) { n++; d = dayBefore(d); }
      return n;
    },
    note(key, text) {
      if (text === undefined) return (mem.notes || {})[key] || '';
      mem.notes = mem.notes || {}; mem.notes[key] = text; save();
    },
    reset() { mem = blank(); save(); },
    // Progress file: export everything; import merges, keeping the better of the two for each lesson, so loading an older file loses nothing.
    exportText: () => JSON.stringify(Object.assign({app: 'graphwalk'}, mem)),
    importText(text) {
      const d = JSON.parse(text);
      if (!d || d.app !== 'graphwalk' || typeof d.done !== 'object' || !Array.isArray(d.missed) || !Array.isArray(d.days)) throw new Error('not a Graphwalk progress file');
      for (const [id, r] of Object.entries(d.done)) { const pts = +(r && r.pts) || 0; if (!mem.done[id] || mem.done[id].pts < pts) mem.done[id] = {pts, date: String(r.date || '')}; }
      d.missed.forEach(m => { if (m) this.miss(String(m.l), String(m.e)); });
      mem.days = [...new Set(mem.days.concat(d.days.filter(s => /^\d{4}-\d\d-\d\d$/.test(s))))].sort();
      mem.notes = Object.assign({}, Object.fromEntries(Object.entries(d.notes || {}).map(([k, v]) => [k, String(v)])), mem.notes);
      mem.xp = Math.max(mem.xp, +d.xp || 0);
      save();
      return Object.keys(d.done).length;
    }
  };
}
