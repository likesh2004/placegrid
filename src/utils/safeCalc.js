// Simple arithmetic parser (+ - * / and parentheses) without eval()
export function evaluateExpression(input) {
  const s = String(input).replace(/\s+/g, '');
  if (!s) return '0';
  if (!/^[0-9+\-*/().]+$/.test(s)) throw new Error('Invalid');

  let i = 0;
  const parseExpr = () => {
    let val = parseTerm();
    while (s[i] === '+' || s[i] === '-') {
      const op = s[i++];
      val = op === '+' ? val + parseTerm() : val - parseTerm();
    }
    return val;
  };
  const parseTerm = () => {
    let val = parseFactor();
    while (s[i] === '*' || s[i] === '/') {
      const op = s[i++];
      const right = parseFactor();
      if (op === '/' && right === 0) throw new Error('Divide by zero');
      val = op === '*' ? val * right : val / right;
    }
    return val;
  };
  const parseFactor = () => {
    if (s[i] === '+') { i++; return parseFactor(); }
    if (s[i] === '-') { i++; return -parseFactor(); }
    if (s[i] === '(') {
      i++;
      const val = parseExpr();
      if (s[i++] !== ')') throw new Error('Parens');
      return val;
    }
    const start = i;
    while (i < s.length && ((s[i] >= '0' && s[i] <= '9') || s[i] === '.')) i++;
    const num = Number(s.slice(start, i));
    if (i === start || Number.isNaN(num)) throw new Error('Number');
    return num;
  };

  const out = parseExpr();
  if (i !== s.length || !Number.isFinite(out)) throw new Error('Invalid');
  return String(Number(out.toPrecision(12)));
}
