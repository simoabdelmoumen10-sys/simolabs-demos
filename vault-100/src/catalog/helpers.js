export function num(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

export function safeDiv(numerator, denominator, fallback = 0) {
  const n = num(numerator, 0);
  const d = num(denominator, 0);
  if (d <= 0) return fallback;
  const result = n / d;
  return Number.isFinite(result) ? result : fallback;
}

export function usd(value) {
  const n = num(value, 0);
  const abs = Math.abs(n).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  return n < 0 ? `-$${abs}` : `$${abs}`;
}

export function pct(value) {
  const n = num(value, 0);
  return `${n.toFixed(1)}%`;
}

export function clampMin(value, min = 0) {
  return Math.max(min, num(value, min));
}

export function makeResult(headline, metrics, summaryText) {
  return { headline, metrics, summaryText };
}
