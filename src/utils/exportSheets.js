function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function downloadHtmlFile(filename, html) {
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

const SHEET_STYLES = `
  body { font-family: Inter, system-ui, -apple-system, sans-serif; max-width: 860px; margin: 0 auto; padding: 32px 24px; color: #10201f; line-height: 1.55; }
  h1 { font-size: 28px; margin: 0 0 6px; }
  h2 { font-size: 18px; margin: 28px 0 12px; padding-bottom: 6px; border-bottom: 2px solid #4f46e5; color: #1e293b; }
  h3 { font-size: 15px; margin: 0 0 6px; color: #0f172a; }
  .subtitle { color: #475569; font-size: 13px; margin: 0 0 24px; }
  .card { border: 1px solid #cbd5e1; border-radius: 10px; padding: 14px 16px; margin-bottom: 12px; break-inside: avoid; }
  .meta { font-size: 12px; color: #4f46e5; font-weight: 600; margin-bottom: 6px; }
  ul, ol { margin: 6px 0 0; padding-left: 20px; }
  li { margin-bottom: 4px; font-size: 13px; }
  pre { background: #f1f5f9; padding: 10px 12px; border-radius: 8px; overflow-x: auto; font-size: 12px; }
  .answer { margin-top: 8px; padding: 8px 10px; background: #ecfdf5; border-left: 3px solid #10b981; font-size: 13px; }
  .print-btn { float: right; padding: 8px 14px; border: 1px solid #4f46e5; background: #4f46e5; color: #fff; border-radius: 6px; cursor: pointer; font-weight: 600; }
  @media print { .print-btn { display: none; } body { padding: 0; } }
`;

export function downloadFormulaSheet(topics) {
  const categories = [...new Set(topics.map((t) => t.category))];
  const sectionsHtml = categories
    .map((category) => {
      const cards = topics
        .filter((t) => t.category === category)
        .map(
          (t) => `
          <div class="card">
            <h3>${escapeHtml(t.title)} — <span style="font-weight:400;color:#475569">${escapeHtml(t.desc)}</span></h3>
            <ul>
              ${t.formulas.map((f) => `<li><code>${escapeHtml(f)}</code></li>`).join('')}
            </ul>
            ${
              t.worked
                ? `<div class="answer"><strong>Example:</strong> ${escapeHtml(t.worked.question)}<br/>${escapeHtml(t.worked.solution.join(' → '))}</div>`
                : ''
            }
          </div>`
        )
        .join('');
      return `<h2>${escapeHtml(category)}</h2>${cards}`;
    })
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>PLACE/Grid — Formula Sheet</title>
  <style>${SHEET_STYLES}</style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  <h1>PLACE/Grid — Formula Sheet</h1>
  <p class="subtitle">${topics.length} topics across ${categories.join(', ')} • Open in browser and press Ctrl/Cmd + P to save as PDF.</p>
  ${sectionsHtml}
</body>
</html>`;

  downloadHtmlFile('placegrid-formula-sheet.html', html);
}

export function downloadAiLiteracySheet(questions, label = 'Combined AI Literacy') {
  const letters = ['A', 'B', 'C', 'D'];
  const renderCode = (text) => escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');
  const cardsHtml = questions
    .map((q, idx) => {
      const statementsHtml = q.statements?.length
        ? `<ul>${q.statements.map((s) => `<li>${escapeHtml(s)}</li>`).join('')}</ul>`
        : '';
      const optionsHtml = `<ol type="A">${q.options
        .map((o) => `<li>${escapeHtml(typeof o === 'string' ? o : o.text)}</li>`)
        .join('')}</ol>`;
      const notesHtml = q.options.some((o) => typeof o === 'object' && o.note)
        ? `<ul>${q.options
            .map((o, i) => `<li><strong>${letters[i]}:</strong> ${escapeHtml(o.note)}</li>`)
            .join('')}</ul>`
        : '';
      const ansText = typeof q.options[q.answer] === 'string' ? q.options[q.answer] : q.options[q.answer].text;
      return `
      <div class="card">
        <div class="meta">Q${idx + 1} • ${escapeHtml(q.difficulty)} • ${escapeHtml(q.pillarName)} • ${escapeHtml(q.type)}</div>
        <h3>${renderCode(q.question)}</h3>
        ${statementsHtml}
        ${optionsHtml}
        <div class="answer">
          <strong>Answer: ${letters[q.answer]}.</strong> ${escapeHtml(ansText)}${
            q.explanation ? `<br/>${escapeHtml(q.explanation)}` : ''
          }
          ${notesHtml}
        </div>
      </div>`;
    })
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>PLACE/Grid — AI Literacy Practice Set (${escapeHtml(label)})</title>
  <style>${SHEET_STYLES}</style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  <h1>PLACE/Grid — AI Literacy Practice Set</h1>
  <p class="subtitle">${escapeHtml(label)} • ${questions.length} MCQs with explanations • Press Ctrl/Cmd + P to save as PDF.</p>
  ${cardsHtml}
</body>
</html>`;

  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'all';
  downloadHtmlFile(`placegrid-ai-literacy-${slug}.html`, html);
}

export function downloadTechAssessmentSheet(questions, label = 'Technical Assessment') {
  const letters = ['A', 'B', 'C', 'D'];
  const renderCode = (text) =>
    escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');

  const cardsHtml = questions
    .map((q, idx) => {
      const optionsHtml = `<ol type="A">${q.options
        .map((o) => `<li>${escapeHtml(o)}</li>`)
        .join('')}</ol>`;
      return `
      <div class="card">
        <div class="meta">Q${idx + 1} • ${escapeHtml(q.sectionName)}</div>
        <h3>${renderCode(q.question)}</h3>
        ${optionsHtml}
        <div class="answer">
          <strong>Answer: ${letters[q.answer]}.</strong> ${escapeHtml(q.options[q.answer])}
        </div>
      </div>`;
    })
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>PLACE/Grid — Technical Assessment (${escapeHtml(label)})</title>
  <style>${SHEET_STYLES}</style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  <h1>PLACE/Grid — Technical Assessment Practice Bank</h1>
  <p class="subtitle">${escapeHtml(label)} • ${questions.length} MCQs with answer key • Press Ctrl/Cmd + P to save as PDF.</p>
  ${cardsHtml}
</body>
</html>`;

  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'all';
  downloadHtmlFile(`placegrid-technical-${slug}.html`, html);
}

export function downloadCsCoreSheet(questions, label = 'CS Core Fundamentals') {
  const letters = ['A', 'B', 'C', 'D'];
  const renderCode = (text) =>
    escapeHtml(text).replace(/`([^`]+)`/g, '<code>$1</code>');

  const cardsHtml = questions
    .map((q, idx) => {
      const optionsHtml = `<ol type="A">${q.options
        .map((o) => `<li>${renderCode(o)}</li>`)
        .join('')}</ol>`;
      return `
      <div class="card">
        <div class="meta">Q${idx + 1} • ${escapeHtml(q.sectionName)}</div>
        <h3>${renderCode(q.question)}</h3>
        ${optionsHtml}
        <div class="answer">
          <strong>Answer: ${letters[q.answer]}.</strong> ${renderCode(q.options[q.answer])}${
            q.explanation ? `<br/>${renderCode(q.explanation)}` : ''
          }
        </div>
      </div>`;
    })
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>PLACE/Grid — CS Core Fundamentals (${escapeHtml(label)})</title>
  <style>${SHEET_STYLES}</style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  <h1>PLACE/Grid — CS Core Fundamentals</h1>
  <p class="subtitle">${escapeHtml(label)} • ${questions.length} MCQs with explanations &amp; answer key • Press Ctrl/Cmd + P to save as PDF.</p>
  ${cardsHtml}
</body>
</html>`;

  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'all';
  downloadHtmlFile(`placegrid-cs-core-${slug}.html`, html);
}

export function downloadAptitudeMcqSheet(questions, label = 'Aptitude MCQs') {
  const letters = ['A', 'B', 'C', 'D'];
  const renderRich = (text) =>
    escapeHtml(text)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  const cardsHtml = questions
    .map((q, idx) => {
      const optionsHtml = `<ol type="A">${q.options
        .map((o) => `<li>${renderRich(o)}</li>`)
        .join('')}</ol>`;
      return `
      <div class="card">
        <div class="meta">Q${idx + 1} • ${escapeHtml(q.category)}${q.tier ? ` • ${escapeHtml(q.tier)}` : ''}</div>
        <h3>${renderRich(q.q)}</h3>
        ${optionsHtml}
        <div class="answer">
          <strong>Answer: ${letters[q.answer]}.</strong> ${renderRich(q.options[q.answer])}${
            q.explanation ? `<br/>${renderRich(q.explanation)}` : ''
          }
        </div>
      </div>`;
    })
    .join('');

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>PLACE/Grid — Aptitude MCQ Bank (${escapeHtml(label)})</title>
  <style>${SHEET_STYLES}</style>
</head>
<body>
  <button class="print-btn" onclick="window.print()">Print / Save as PDF</button>
  <h1>PLACE/Grid — Aptitude Practice MCQs</h1>
  <p class="subtitle">${escapeHtml(label)} • ${questions.length} MCQs with step-by-step solutions • Press Ctrl/Cmd + P to save as PDF.</p>
  ${cardsHtml}
</body>
</html>`;

  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'all';
  downloadHtmlFile(`placegrid-aptitude-mcqs-${slug}.html`, html);
}
