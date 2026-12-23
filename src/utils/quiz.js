export function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function shuffleQuestions(list) {
  return shuffle(list).map((q) => {
    const opts = shuffle(q.options.map((text, i) => ({ text, ok: i === q.answer })));
    return {
      ...q,
      options: opts.map((o) => o.text),
      answer: opts.findIndex((o) => o.ok),
    };
  });
}

export function formatTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  return `${String(m).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
