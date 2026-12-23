export function renderText(text) {
  return String(text)
    .split(/(`[^`]+`|\*\*[^*]+\*\*)/g)
    .map((part, i) => {
      if (part.startsWith('`') && part.endsWith('`')) return <code key={i}>{part.slice(1, -1)}</code>;
      if (part.startsWith('**') && part.endsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
      return part;
    });
}
