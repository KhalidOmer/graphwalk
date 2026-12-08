/* Graphwalk text: a small Markdown subset with KaTeX maths.
   Supported: paragraphs (blank line), "- " lists, **bold**, *italic*, $inline$, $$display$$, \$ for a dollar sign. */
window.GW = window.GW || {};
{
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function dedent(s) {
    const lines = String(s).replace(/\r/g, '').split('\n');
    while (lines.length && !lines[0].trim()) lines.shift();
    while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
    const ind = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
    return lines.map(l => l.slice(isFinite(ind) ? ind : 0)).join('\n');
  }

  function tex(src, display) {
    if (window.katex) {
      try { return katex.renderToString(src, {displayMode: display, throwOnError: false, strict: false}); }
      catch (e) { /* fall through */ }
    }
    return '<code>' + esc(src) + '</code>';
  }

  // Replace maths by placeholders so Markdown rules never touch it.
  function pull(s, store) {
    s = s.replace(/\\\$/g, '\u0001');
    s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => { store.push([m.trim(), true]); return '\u0000' + (store.length - 1) + '\u0000'; });
    s = s.replace(/\$([^$\n]+?)\$/g, (_, m) => { store.push([m, false]); return '\u0000' + (store.length - 1) + '\u0000'; });
    return s;
  }
  function inline(s) {
    return esc(s)
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*\s][^*]*?)\*/g, '<em>$1</em>');
  }
  function put(s, store) {
    return s.replace(/\u0000(\d+)\u0000/g, (_, i) => tex(store[i][0], store[i][1])).replace(/\u0001/g, '$');
  }

  GW.md = function (src) {
    const store = [];
    const body = pull(dedent(src), store);
    const html = body.split(/\n\s*\n/).map(block => {
      const lines = block.split('\n');
      if (lines.every(l => /^\s*- /.test(l))) {
        return '<ul>' + lines.map(l => '<li>' + inline(l.replace(/^\s*- /, '')) + '</li>').join('') + '</ul>';
      }
      const one = block.trim();
      if (/^\u0000\d+\u0000$/.test(one) && store[+one.slice(1, -1)][1]) return one;
      return '<p>' + inline(lines.map(l => l.trim()).join(' ')) + '</p>';
    }).join('');
    return put(html, store);
  };

  GW.mi = function (src) {
    const store = [];
    return put(inline(pull(String(src), store)), store);
  };

  GW.esc = esc;
  // ['a', 'b', 'c'] -> 'a, b and c'
  GW.andList = xs => xs.length < 2 ? xs.join('') : xs.slice(0, -1).join(', ') + ' and ' + xs[xs.length - 1];
}
