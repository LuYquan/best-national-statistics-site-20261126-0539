// Hand-drawn SVG charts. No libraries, no network: every chart is
// built from the data as an SVG string and inlined into the page.
export function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
}
export function fmt(n, d = 2) {
  return Number(n).toLocaleString("en-US", { minimumFractionDigits: d,
    maximumFractionDigits: d });
}
function niceTicks(max, count) {
  const step = max / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10;
  return nice * mag;
}
export function lineChart(labels, values, opts = {}) {
  const w = 640, h = opts.height || 300, padL = 46, padR = 14;
  const padT = 26, padB = 30, color = opts.color || "#c8102e";
  const max = Math.max(...values) * 1.08, min = Math.min(...values) * 0.92;
  const x = (i) => padL + (i * (w - padL - padR)) / (labels.length - 1);
  const y = (v) => padT + ((max - v) * (h - padT - padB)) / (max - min);
  const tick = niceTicks(max - min, 4);
  let grid = "";
  for (let v = Math.ceil(min / tick) * tick; v <= max; v += tick) {
    grid += `<line x1="${padL}" y1="${y(v)}" x2="${w - padR}" y2="${y(v)}" stroke="#e3dccf"/>`;
    grid += `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#6b645a">${fmt(v, tick < 1 ? 1 : 0)}</text>`;
  }
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ");
  const area = `${padL},${h - padB} ${pts} ${x(values.length - 1).toFixed(1)},${h - padB}`;
  let dots = "";
  values.forEach((v, i) => {
    const hot = opts.highlight === i;
    dots += `<circle cx="${x(i)}" cy="${y(v)}" r="${hot ? 6 : 4}" fill="${color}" stroke="#fff" stroke-width="2"/>`;
    dots += `<text x="${x(i)}" y="${y(v) - 11}" text-anchor="middle" font-size="12" font-weight="700" fill="#1c1a17">${opts.format ? opts.format(v) : fmt(v)}</text>`;
  });
  let labs = "";
  labels.forEach((l, i) => {
    labs += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle" font-size="12" fill="#6b645a">${esc(l)}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Line chart")}">${grid}<polygon points="${area}" fill="${color}" opacity="0.08"/><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}${labs}</svg>`;
}
export function barChart(labels, values, opts = {}) {
  const w = 640, h = opts.height || 300, padL = 46, padR = 10;
  const padT = 26, padB = 30, color = opts.color || "#1d4e89";
  const max = Math.max(...values) * 1.12;
  const slot = (w - padL - padR) / labels.length;
  const bw = Math.min(64, slot * 0.62);
  const y = (v) => padT + ((max - v) * (h - padT - padB)) / max;
  const tick = niceTicks(max, 4);
  let grid = "";
  for (let v = 0; v <= max; v += tick) {
    grid += `<line x1="${padL}" y1="${y(v)}" x2="${w - padR}" y2="${y(v)}" stroke="#e3dccf"/>`;
    grid += `<text x="${padL - 8}" y="${y(v) + 4}" text-anchor="end" font-size="11" fill="#6b645a">${fmt(v, tick < 1 ? 1 : 0)}</text>`;
  }
  let bars = "";
  values.forEach((v, i) => {
    const cx = padL + slot * i + slot / 2;
    const hot = opts.highlight === i;
    bars += `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y(v).toFixed(1)}" width="${bw}" height="${(h - padB - y(v)).toFixed(1)}" rx="3" fill="${hot ? "#c8102e" : color}"/>`;
    bars += `<text x="${cx}" y="${y(v) - 7}" text-anchor="middle" font-size="12" font-weight="700" fill="#1c1a17">${opts.format ? opts.format(v) : fmt(v)}</text>`;
    bars += `<text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="12" fill="#6b645a">${esc(labels[i])}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.label || "Bar chart")}">${grid}${bars}</svg>`;
}
export function donutChart(parts, opts = {}) {
  const size = opts.size || 220, thick = opts.thickness || 30;
  const r = (size - thick) / 2, c = 2 * Math.PI * r;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let offset = 0, rings = "";
  parts.forEach((p) => {
    const frac = p.value / total;
    rings += `<circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${p.color}" stroke-width="${thick}" stroke-dasharray="${(frac * c).toFixed(1)} ${c.toFixed(1)}" stroke-dashoffset="${(-offset * c).toFixed(1)}" transform="rotate(-90 ${size / 2} ${size / 2})"/>`;
    offset += frac;
  });
  const center = opts.center || "";
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${esc(opts.label || "Donut chart")}">${rings}<text x="50%" y="47%" text-anchor="middle" font-size="26" font-weight="700" font-family="Georgia,serif" fill="#1c1a17">${esc(center)}</text><text x="50%" y="60%" text-anchor="middle" font-size="11" fill="#6b645a">${esc(opts.centerSub || "")}</text></svg>`;
}
export function hbarRows(items, opts = {}) {
  const max = Math.max(...items.map((i) => i.value));
  const color = opts.color || "#c8102e";
  return items.map((i) => {
    const pct = ((i.value / max) * 100).toFixed(1);
    return `<div class="bar-row"><span>${esc(i.name)}</span><span class="bar-track"><span class="bar-fill" style="display:block;width:${pct}%;background:${i.color || color}"></span></span><span class="bar-val">${esc(i.text)}</span></div>`;
  }).join("");
}

