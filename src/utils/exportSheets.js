// Set to true to show "Export PDF" / "Formula PDF" buttons across the site
export const SHOW_PDF_EXPORT = false;

const esc = (v) =>
  String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');

const rich = (v) =>
  esc(v)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

const CSS = `
  body{font-family:system-ui,sans-serif;max-width:820px;margin:0 auto;padding:24px;color:#111;line-height:1.5}
  h2{margin:24px 0 10px;border-bottom:2px solid #222;padding-bottom:4px}
  .card{border:1px solid #ccc;border-radius:8px;padding:12px;margin-bottom:10px;break-inside:avoid}
  .meta{font-size:12px;color:#555;margin-bottom:4px}
  .ans{margin-top:8px;padding:6px 10px;background:#ecfdf5;border-left:3px solid #10b981;font-size:13px}
  @media print{button{display:none}}
`;

function saveHtml(name, title, sub, body) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>${CSS}</style></head><body><button onclick="print()" style="float:right">Print / Save PDF</button><h1>${esc(title)}</h1><p>${esc(sub)}</p>${body}</body></html>`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}

export function downloadFormulaSheet(topics) {
  const cats = [...new Set(topics.map((t) => t.category))];
  const body = cats
    .map((cat) => {
      const cards = topics
        .filter((t) => t.category === cat)
        .map(
          (t) => `<div class="card"><strong>${esc(t.title)}</strong> — ${esc(t.desc)}<ul>${t.formulas.map((f) => `<li><code>${esc(f)}</code></li>`).join('')}</ul>${t.worked ? `<div class="ans"><b>Example:</b> ${esc(t.worked.question)}<br>${esc(t.worked.solution.join(' → '))}</div>` : ''}</div>`
        )
        .join('');
      return `<h2>${esc(cat)}</h2>${cards}`;
    })
    .join('');
  saveHtml('placegrid-formula-sheet.html', 'PLACE/Grid — Formula Sheet', `${topics.length} topics`, body);
}

export function downloadQuestionSheet(questions, title) {
  const letters = ['A', 'B', 'C', 'D'];
  const body = questions
    .map((q, i) => {
      const tag = q.sectionName || q.pillarName || q.category || '';
      const st = q.statements ? `<ul>${q.statements.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : '';
      const opts = `<ol type="A">${q.options.map((o) => `<li>${rich(o)}</li>`).join('')}</ol>`;
      return `<div class="card"><div class="meta">Q${i + 1} · ${esc(tag)}</div><strong>${rich(q.question)}</strong>${st}${opts}<div class="ans"><b>Answer: ${letters[q.answer]}.</b> ${rich(q.options[q.answer])}${q.explanation ? `<br>${rich(q.explanation)}` : ''}</div></div>`;
    })
    .join('');
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  saveHtml(`placegrid-${slug}.html`, title, `${questions.length} MCQs with answer key`, body);
}
