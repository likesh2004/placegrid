/**
 * Safe recursive-descent arithmetic evaluator supporting +, -, *, /, parentheses,
 * unary +/-, and decimal numbers. Never uses eval() or Function().
 */
export function evaluateExpression(rawInput) {
  const expr = String(rawInput).replace(/\s+/g, '');
  if (!expr) return '0';
  if (!/^[0-9+\-*/().]+$/.test(expr)) {
    throw new Error('Invalid characters');
  }

  let pos = 0;

  function peek() {
    return expr[pos];
  }

  function consume() {
    return expr[pos++];
  }

  function parseExpression() {
    let value = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const op = consume();
      const right = parseTerm();
      value = op === '+' ? value + right : value - right;
    }
    return value;
  }

  function parseTerm() {
    let value = parseFactor();
    while (peek() === '*' || peek() === '/') {
      const op = consume();
      const right = parseFactor();
      if (op === '/') {
        if (right === 0) throw new Error('Division by zero');
        value /= right;
      } else {
        value *= right;
      }
    }
    return value;
  }

  function parseFactor() {
    if (peek() === '+') {
      consume();
      return parseFactor();
    }
    if (peek() === '-') {
      consume();
      return -parseFactor();
    }
    if (peek() === '(') {
      consume();
      const value = parseExpression();
      if (consume() !== ')') throw new Error('Unmatched parenthesis');
      return value;
    }
    return parseNumber();
  }

  function parseNumber() {
    const start = pos;
    let seenDot = false;
    while (pos < expr.length) {
      const ch = expr[pos];
      if (ch >= '0' && ch <= '9') {
        pos++;
      } else if (ch === '.' && !seenDot) {
        seenDot = true;
        pos++;
      } else {
        break;
      }
    }
    if (pos === start || expr.slice(start, pos) === '.') {
      throw new Error('Expected number');
    }
    return Number(expr.slice(start, pos));
  }

  const result = parseExpression();
  if (pos !== expr.length || !Number.isFinite(result)) {
    throw new Error('Invalid expression');
  }

  // Round away floating point noise (e.g., 0.1 + 0.2 -> 0.3)
  return String(Number(result.toPrecision(12)));
}
