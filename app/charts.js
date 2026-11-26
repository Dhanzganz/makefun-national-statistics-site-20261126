// Statistik Nusantara — hand-drawn canvas charts.
// No chart library: three small helpers (line, bar, horizontal bar) that
// paint directly on a <canvas> with the site palette. Every helper sizes
// itself to its element, draws axes, gridlines and value labels, and is
// safe to call again after a resize or a data change.

const INK = '#123f3a'; // deep teal text
const FAINT = '#7a8a86'; // muted axis grey-green
const GRID = '#e3ddd0'; // warm paper gridline
const TEAL = '#0f766e';
const TEAL_SOFT = '#14b8a6';
const AMBER = '#d97706';
const AMBER_SOFT = '#f59e0b';
const PAPER = '#faf6ee';

// Prepare a canvas for crisp drawing on high-DPI screens and return its
// 2d context plus the CSS-pixel width/height we will draw in.
function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const width = Math.max(120, rect.width);
  const height = Math.max(120, rect.height);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
  ctx.textBaseline = 'middle';
  return { ctx, width, height };
}

// Shared frame: plot area, horizontal gridlines and y labels.
function frame(ctx, width, height, min, max, ticks = 4, bottomPad = 30) {
  const pad = { left: 52, right: 14, top: 14, bottom: bottomPad };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const span = max - min || 1;
  const y = (v) => pad.top + plotH - ((v - min) / span) * plotH;
  ctx.strokeStyle = GRID;
  ctx.fillStyle = FAINT;
  ctx.lineWidth = 1;
  ctx.textAlign = 'right';
  for (let i = 0; i <= ticks; i += 1) {
    const v = min + (span * i) / ticks;
    const yy = y(v);
    ctx.beginPath();
    ctx.moveTo(pad.left, yy);
    ctx.lineTo(width - pad.right, yy);
    ctx.stroke();
    ctx.fillText(formatTick(v), pad.left - 8, yy);
  }
  return { pad, plotW, plotH, y };
}

function formatTick(v) {
  // A tick that lands a hair below zero (floating-point) must read "0",
  // never "-0".
  if (Math.abs(v) < 0.005) return '0';
  const abs = Math.abs(v);
  if (abs >= 1000) return (v / 1000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' rb';
  if (Number.isInteger(v)) return String(v);
  return v.toLocaleString('id-ID', { maximumFractionDigits: 2 });
}

function niceRange(values, padFrac = 0.12) {
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const pad = (max - min) * padFrac;
  min -= pad;
  max += pad;
  if (min > 0 && min - pad < 0) min = 0;
  return { min, max };
}

// Line chart: points joined by a smooth-ish polyline, dots on each point,
// the first and last values labelled clear of the axis.
export function drawLine(canvas, points, opts = {}) {
  const { ctx, width, height } = setup(canvas);
  const values = points.map((p) => p.value);
  const { min, max } = niceRange(values);
  const { pad, plotW, y } = frame(ctx, width, height, min, max);
  const n = points.length;
  const x = (i) => pad.left + (n === 1 ? plotW / 2 : (plotW * i) / (n - 1));

  ctx.strokeStyle = opts.color || TEAL;
  ctx.lineWidth = 2.5;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(x(i), y(p.value));
    else ctx.lineTo(x(i), y(p.value));
  });
  ctx.stroke();

  ctx.fillStyle = opts.color || TEAL;
  points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(p.value), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PAPER;
    ctx.beginPath();
    ctx.arc(x(i), y(p.value), 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = opts.color || TEAL;
  });

  // Year labels under the axis.
  ctx.fillStyle = FAINT;
  ctx.textAlign = 'center';
  points.forEach((p, i) => {
    ctx.fillText(String(p.year), x(i), height - 10);
  });

  // First and last values, placed inside the plot with clearance from the
  // y-axis labels so they never collide.
  ctx.fillStyle = INK;
  ctx.font = 'bold 12px system-ui, -apple-system, "Segoe UI", sans-serif';
  const first = points[0];
  const last = points[n - 1];
  ctx.textAlign = 'left';
  ctx.fillText(formatTick(first.value), x(0) + 10, y(first.value) - 12);
  ctx.textAlign = 'right';
  ctx.fillText(formatTick(last.value), x(n - 1) - 10, y(last.value) - 12);
  ctx.font = '12px system-ui, -apple-system, "Segoe UI", sans-serif';
}

// Vertical bar chart: one bar per point, value on top, year below.
export function drawBars(canvas, points, opts = {}) {
  const { ctx, width, height } = setup(canvas);
  const values = points.map((p) => p.value);
  const min = Math.min(0, ...values);
  const { max } = niceRange(values);
  // A series with a negative bar needs extra room under the plot: the
  // negative value sits below its bar, clear of the year labels.
  const hasNegative = values.some((v) => v < 0);
  const { pad, plotW, plotH, y } = frame(ctx, width, height, min, max, 4, hasNegative ? 52 : 30);
  const n = points.length;
  const slot = plotW / n;
  const barW = Math.min(46, slot * 0.62);
  const zeroY = y(0);

  points.forEach((p, i) => {
    const cx = pad.left + slot * i + slot / 2;
    const top = y(p.value);
    const isNegative = p.value < 0;
    ctx.fillStyle = isNegative ? AMBER : opts.color || TEAL;
    const barTop = isNegative ? zeroY : top;
    const barH = Math.abs(zeroY - top);
    ctx.fillRect(cx - barW / 2, barTop, barW, Math.max(2, barH));
    // Positive bars carry their value above the bar; a negative bar (the
    // 2020 contraction) carries its value in dark ink just below the bar's
    // bottom edge, where the extra bottom padding leaves it clear of the
    // year labels.
    ctx.fillStyle = INK;
    ctx.fillText(formatTick(p.value), cx, isNegative ? zeroY + Math.abs(zeroY - top) + 12 : top - 10);
    ctx.fillStyle = FAINT;
    ctx.fillText(String(p.year), cx, height - 10);
  });
  // Keep the plot area height honest for the value labels.
  void plotH;
}

// Horizontal bar chart: labelled rows, longest bar first.
export function drawHBars(canvas, rows, opts = {}) {
  const { ctx, width, height } = setup(canvas);
  const max = Math.max(...rows.map((r) => r.value)) * 1.08;
  const labelW = opts.labelWidth || 132;
  const rowH = (height - 16) / rows.length;
  const barX = labelW + 10;
  const barW = width - barX - 64;

  rows.forEach((r, i) => {
    const cy = 8 + rowH * i + rowH / 2;
    ctx.fillStyle = INK;
    ctx.textAlign = 'right';
    ctx.fillText(r.name, labelW, cy);
    const w = Math.max(2, (r.value / max) * barW);
    ctx.fillStyle = i % 2 === 0 ? TEAL : TEAL_SOFT;
    ctx.fillRect(barX, cy - 9, w, 18);
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText(formatTick(r.value), barX + w + 8, cy);
  });
}
