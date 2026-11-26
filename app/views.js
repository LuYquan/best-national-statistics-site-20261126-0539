// One render function per section. Each returns the section's HTML
// for the current state; main.js swaps it into #view on navigation.
import { YEARS, YEAR_DATA, GDP_PER_CAPITA_2024, QUARTERLY_GROWTH_2024,
  SECTORS_2024, INDUSTRY_2024, AGE_GROUPS_2024, POP_2024,
  CPI_CATEGORIES_2024, INCOME_2024, TRADE_2024, PARTNERS_2024,
  REGIONS, BLOCS_2024 } from "./data.js";
import { esc, fmt, lineChart, barChart, donutChart, hbarRows } from "./charts.js";
export function yearPicker(state) {
  const btns = YEARS.map((y) =>
    `<button class="year-btn${y === state.year ? " active" : ""}" data-year="${y}" aria-pressed="${y === state.year}">${y}</button>`).join("");
  return `<div class="year-picker"><label>Year</label><span class="years">${btns}</span><span class="year-note">Pick a year — every headline figure and chart on this page follows it.</span></div>`;
}
function kpi(label, value, sub, change, down) {
  const ch = change === null ? "" : `<span class="k-change${down ? " down" : ""}">${change}</span> `;
  return `<div class="kpi"><div class="k-label">${label}</div><div class="k-value">${value}</div><div class="k-sub">${ch}${sub}</div></div>`;
}
function srcLine(text) {
  return `<p class="src">Source: ${text}</p>`;
}
function overviewView(state) {
  const d = YEAR_DATA[state.year];
  const gdpSeries = YEARS.map((y) => YEAR_DATA[y].gdp);
  const popSeries = YEARS.map((y) => YEAR_DATA[y].population);
  const hi = YEARS.indexOf(state.year);
  const prev = state.year > 2020 ? YEAR_DATA[state.year - 1] : null;
  const gdpChange = prev ? `+${fmt(d.gdpGrowth, 1)}% on ${state.year - 1}` : "base year";
  const popChange = prev ? `${d.population > prev.population ? "+" : ""}${fmt(d.population - prev.population, 2)} m on ${state.year - 1}` : "base year";
  return `<div class="wrap">
  <section class="hero">
  <p class="eyebrow">People's Republic of China · National statistics</p>
  <h1>China, in numbers.</h1>
  <p class="lede">The headline figures for the world's second-largest economy — GDP, population, prices, jobs, trade and the regions — from the National Bureau of Statistics, presented so you can find an answer in seconds.</p>
  ${yearPicker(state)}
  </section>
  <section class="kpi-grid" aria-label="Headline indicators">
  ${kpi(`GDP, ${state.year}`, `¥${fmt(d.gdp, 2)} tn`, "at current prices", gdpChange, false)}
  ${kpi(`Population, end-${state.year}`, `${fmt(d.population, 2)} m`, "year-end resident population", popChange, d.population < (prev ? prev.population : 1e9))}
  ${kpi(`Consumer prices, ${state.year}`, `+${fmt(d.cpi, 1)}%`, "CPI, year on year", d.cpi <= 0.2 ? "near-flat prices" : null, false)}
  ${kpi(`Unemployment, ${state.year}`, `${fmt(d.unemployment, 1)}%`, "urban surveyed rate, annual average", state.year === 2024 ? "12.56 m new urban jobs" : null, false)}
  </section>
  <section class="grid-2">
  <div class="card">
  <h2>GDP, 2020–${state.year}</h2>
  <div class="chart-wrap">${lineChart(YEARS.map(String), gdpSeries, { highlight: hi, format: (v) => `¥${fmt(v, 0)}tn`, label: "GDP in trillion yuan, 2020 to 2024" })}</div>
  <p class="chart-note">GDP grew ${fmt(d.gdpGrowth, 1)}% in real terms in ${state.year}. Per-capita GDP in 2024 was ¥${GDP_PER_CAPITA_2024.toLocaleString("en-US")}.</p>
  ${srcLine("NBS, Statistical Communiqué 2024.")}
  </div>
  <div class="card">
  <h2>Where the economy sits</h2>
  <div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
  ${donutChart(SECTORS_2024.map((s, i) => ({ value: s.share, color: ["#c8102e", "#1d4e89", "#0e6e64"][i] })), { center: "56.7%", centerSub: "services share", label: "Shares of the three industries in GDP, 2024" })}
  <div class="donut-legend">
  ${SECTORS_2024.map((s, i) => `<div><span class="sw" style="background:${["#c8102e", "#1d4e89", "#0e6e64"][i]}"></span> ${s.name} — <b>${fmt(s.share, 1)}%</b> (¥${fmt(s.value, 0)} bn)</div>`).join("")}
  </div></div>
  <p class="chart-note">Services passed half of GDP a decade ago and keep gaining; industry still makes up more than a third.</p>
  </div>
  </section>
  <section class="grid-2">
  <div class="card">
  <h2>Population, 2020–${state.year}</h2>
  <div class="chart-wrap">${lineChart(YEARS.map(String), popSeries, { highlight: hi, color: "#0e6e64", format: (v) => `${fmt(v, 0)}m`, label: "Year-end population in millions, 2020 to 2024" })}</div>
  <p class="chart-note">Population peaked in 2021 and has fallen for three straight years: 9.54 million births against 10.93 million deaths in 2024.</p>
  ${srcLine("NBS, Statistical Communiqué 2024, Table 1.")}
  </div>
  <div class="card">
  <h2>2024 at a glance</h2>
  <ul class="fact-list">
  <li><b>¥48.79 tn</b> retail sales of consumer goods <span class="pill green">+3.5%</span></li>
  <li><b>¥43.85 tn</b> goods trade, a record high <span class="pill green">+5.0%</span></li>
  <li><b>¥41,314</b> disposable income per person <span class="pill green">+5.3%</span></li>
  <li><b>706.50 m tonnes</b> of grain, a record harvest <span class="pill green">+1.6%</span></li>
  <li><b>13.17 m</b> new-energy vehicles built <span class="pill green">+38.7%</span></li>
  <li><b>67.0%</b> of people live in cities <span class="pill">+0.84 pp</span></li>
  </ul>
  ${srcLine("NBS, Statistical Communiqué 2024.")}
  </div>
  </section>
  <h2 class="section-title">Explore the sections</h2>
  <div class="link-cards">
  <a class="link-card" href="#/economy"><h3>Economy →</h3><p>GDP by year and quarter, industries, investment and consumption.</p></a>
  <a class="link-card" href="#/population"><h3>Population →</h3><p>Age structure, urbanisation, births and deaths, jobs.</p></a>
  <a class="link-card" href="#/prices"><h3>Prices &amp; Labour →</h3><p>CPI by category, producer prices, unemployment and incomes.</p></a>
  <a class="link-card" href="#/trade"><h3>Trade →</h3><p>Exports, imports, surplus, services and trading partners.</p></a>
  <a class="link-card" href="#/regions"><h3>Regions →</h3><p>All 31 provinces, ranked and sortable, plus regional blocs.</p></a>
  <a class="link-card" href="#/about"><h3>About &amp; methods →</h3><p>Where every figure comes from and what it means.</p></a>
  </div>
  </div>`;
}
function economyView(state) {
  const d = YEAR_DATA[state.year];
  const hi = YEARS.indexOf(state.year);
  const rows = YEARS.map((y) => {
    const r = YEAR_DATA[y];
    return `<tr><td>${y}</td><td>¥${fmt(r.gdp, 2)} tn</td><td>+${fmt(r.gdpGrowth, 1)}%</td><td>¥${fmt(r.retail, 2)} tn</td><td>${fmt(r.income, 0)} ¥</td></tr>`;
  }).join("");
  return `<div class="wrap">
  <section class="hero">
  <p class="eyebrow">Economy</p>
  <h1>Growth, industry and spending.</h1>
  <p class="lede">GDP passed ¥130 trillion for the first time in 2024, growing 5.0% in real terms. Industry, high-tech manufacturing and new-energy vehicles led; consumption grew more slowly.</p>
  ${yearPicker(state)}
  </section>
  <section class="kpi-grid">
  ${kpi(`GDP, ${state.year}`, `¥${fmt(d.gdp, 2)} tn`, "at current prices", `+${fmt(d.gdpGrowth, 1)}% real growth`, false)}
  ${kpi(`Retail sales, ${state.year}`, `¥${fmt(d.retail, 2)} tn`, "total retail sales of consumer goods", state.year === 2024 ? "+3.5% on 2023" : null, false)}
  ${kpi(`Disposable income, ${state.year}`, `¥${fmt(d.income, 0)}`, "per person, per year", state.year === 2024 ? "+5.3% nominal" : null, false)}
  ${kpi(`Fixed-asset investment, 2024`, `¥51.44 tn`, "excluding rural households", "+3.2% on 2023", false)}
  </section>
  <section class="grid-2">
  <div class="card">
  <h2>GDP by year, 2020–2024</h2>
  <div class="chart-wrap">${barChart(YEARS.map(String), YEARS.map((y) => YEAR_DATA[y].gdp), { highlight: hi, format: (v) => `¥${fmt(v, 0)}tn`, label: "GDP in trillion yuan by year" })}</div>
  <p class="chart-note">Nominal GDP at current prices, as first published. Real growth: 2020 +2.2%, 2021 +8.1%, 2022 +3.0%, 2023 +5.2%, 2024 +5.0%.</p>
  ${srcLine("NBS annual data; 2024 preliminary.")}
  </div>
  <div class="card">
  <h2>Quarterly growth in 2024</h2>
  <div class="chart-wrap">${barChart(QUARTERLY_GROWTH_2024.map((q) => q.q), QUARTERLY_GROWTH_2024.map((q) => q.growth), { color: "#0e6e64", format: (v) => `+${fmt(v, 1)}%`, label: "Quarterly GDP growth, 2024" })}</div>
  <p class="chart-note">Growth dipped mid-year, then picked up to 5.4% in the fourth quarter — the fastest quarter of 2024.</p>
  <h3 style="margin-top:18px">Three industries, 2024</h3>
  ${hbarRows(SECTORS_2024.map((s) => ({ name: s.name, value: s.share, text: `${fmt(s.share, 1)}%`, color: "#1d4e89" })))}
  ${srcLine("NBS, Statistical Communiqué 2024, section I.")}
  </div>
  </section>
  <section class="grid-2">
  <div class="card">
  <h2>Industry in 2024</h2>
  <ul class="fact-list">
  ${INDUSTRY_2024.map((i) => `<li><b>${esc(i.label)}</b> — ${esc(i.value)} <span class="pill green">${esc(i.change)}</span></li>`).join("")}
  </ul>
  ${srcLine("NBS, Statistical Communiqué 2024, sections I–III.")}
  </div>
  <div class="card">
  <h2>The five-year table</h2>
  <table class="data">
  <thead><tr><th>Year</th><th>GDP</th><th>Real growth</th><th>Retail sales</th><th>Income / person</th></tr></thead>
  <tbody>${rows}</tbody>
  </table>
  <p class="chart-note">Income is per-capita disposable income. Retail sales are total retail sales of consumer goods.</p>
  ${srcLine("NBS annual data; 2024 preliminary.")}
  </div>
  </section>
  </div>`;
}
function populationView(state) {
  const d = YEAR_DATA[state.year];
  const hi = YEARS.indexOf(state.year);
  const tab = state.popTab || "age";
  const tabs = [["age", "Age structure"], ["urban", "Urban & rural"], ["jobs", "Jobs"]].map(([k, label]) =>
    `<button class="tab-btn${tab === k ? " active" : ""}" data-poptab="${k}" aria-pressed="${tab === k}">${label}</button>`).join("");
  let panel = "";
  if (tab === "age") {
    panel = `<div class="grid-2eq"><div class="card"><h2>Age structure, end-2024</h2>
    <div class="chart-wrap">${barChart(["0–15", "16–59", "60+", "65+"], [239.99, 857.98, 310.31, 220.23], { color: "#0e6e64", format: (v) => `${fmt(v, 0)}m`, label: "Population by age group, end 2024" })}</div>
    <p class="chart-note">22.0% of the population is 60 or older; 15.6% is 65 or older. The 65+ group has grown every year since 2020.</p></div>
    <div class="card"><h2>Shares of the total</h2>
    ${hbarRows(AGE_GROUPS_2024.slice(0, 3).map((a) => ({ name: a.name, value: a.share, text: `${fmt(a.share, 1)}%`, color: "#0e6e64" })))}
    <p class="chart-note">Children (0–15) are 17.1% of the population, down from 17.8% at the end of 2023; working-age people (16–59) are 60.9%.</p>
    ${srcLine("NBS, Statistical Communiqué 2024, Table 1.")}</div></div>`;
  } else if (tab === "urban") {
    panel = `<div class="grid-2eq"><div class="card"><h2>Urbanisation, 2020–${state.year}</h2>
    <div class="chart-wrap">${lineChart(YEARS.map(String), YEARS.map((y) => YEAR_DATA[y].urbanisation), { highlight: hi, color: "#1d4e89", format: (v) => `${fmt(v, 1)}%`, label: "Urbanisation rate, 2020 to 2024" })}</div>
    <p class="chart-note">The urbanisation rate of permanent residents reached 67.00% at the end of 2024, up 0.84 percentage points on a year earlier.</p></div>
    <div class="card"><h2>Where people live, end-2024</h2>
    <div style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
    ${donutChart([{ value: 67.0, color: "#1d4e89" }, { value: 33.0, color: "#c8102e" }], { center: "67.0%", centerSub: "urban", label: "Urban and rural shares of population, 2024" })}
    <div class="donut-legend">
    <div><span class="sw" style="background:#1d4e89"></span> Urban — <b>943.50 m</b> (67.0%)</div>
    <div><span class="sw" style="background:#c8102e"></span> Rural — <b>464.78 m</b> (33.0%)</div>
    <div><span class="sw" style="background:#0e6e64"></span> Male — <b>719.09 m</b> (51.1%)</div>
    <div><span class="sw" style="background:#a97b00"></span> Female — <b>689.19 m</b> (48.9%)</div>
    </div></div>
    ${srcLine("NBS, Statistical Communiqué 2024, Table 1.")}</div></div>`;
  } else {
    panel = `<div class="grid-2eq"><div class="card"><h2>Jobs, 2024</h2>
    <ul class="fact-list">
    <li><b>734.39 m</b> people employed — 473.45 m of them in cities (64.5%)</li>
    <li><b>12.56 m</b> new urban jobs created, the fourth straight year above 12 million</li>
    <li><b>299.73 m</b> rural migrant workers <span class="pill green">+0.7%</span></li>
    <li><b>5.1%</b> urban surveyed unemployment rate, annual average</li>
    <li><b>5.0%</b> surveyed unemployment rate in the 31 major cities (December)</li>
    </ul>${srcLine("NBS, Statistical Communiqué 2024, section I.")}</div>
    <div class="card"><h2>Births and deaths, 2024</h2>
    <ul class="fact-list">
    <li><b>9.54 m</b> births — crude birth rate <b>6.77‰</b></li>
    <li><b>10.93 m</b> deaths — crude death rate <b>7.76‰</b></li>
    <li>Natural growth <b>−0.99‰</b> — the third year of natural decline</li>
    <li>Population fell by <b>1.39 m</b> over the year, to 1,408.28 m</li>
    </ul>${srcLine("NBS, Statistical Communiqué 2024, section I.")}</div></div>`;
  }
  return `<div class="wrap">
  <section class="hero">
  <p class="eyebrow">Population &amp; demographics</p>
  <h1>1,408 million people — and falling.</h1>
  <p class="lede">China's population peaked in 2021. It is now older, more urban and smaller each year: 67.0% live in cities, 22.0% are 60 or older, and deaths have outnumbered births for three years running.</p>
  ${yearPicker(state)}
  </section>
  <section class="kpi-grid">
  ${kpi(`Population, end-${state.year}`, `${fmt(d.population, 2)} m`, "year-end resident population", state.year === 2024 ? "−1.39 m on 2023" : null, state.year >= 2022)}
  ${kpi(`Urban share, ${state.year}`, `${fmt(d.urbanisation, 2)}%`, "urbanisation rate of permanent residents", state.year === 2024 ? "+0.84 pp on 2023" : null, false)}
  ${kpi(`Grain output, ${state.year}`, `${fmt(d.grain, 2)} m t`, "total grain output", state.year === 2024 ? "+1.6% — a record" : null, false)}
  ${kpi(`Disposable income, ${state.year}`, `¥${fmt(d.income, 0)}`, "per person, per year", state.year === 2024 ? "+5.3% nominal" : null, false)}
  </section>
  <div class="tabs" role="tablist" aria-label="Population topics">${tabs}</div>
  ${panel}
  </div>`;
}
function pricesView(state) {
  const d = YEAR_DATA[state.year];
  const hi = YEARS.indexOf(state.year);
  const cpiRows = CPI_CATEGORIES_2024.map((c) =>
    `<tr><td>${esc(c.name)}</td><td>${c.change > 0 ? "+" : ""}${fmt(c.change, 1)}%</td></tr>`).join("");
  return `<div class="wrap">
  <section class="hero">
  <p class="eyebrow">Prices &amp; labour</p>
  <h1>Prices barely moved. Pay kept rising.</h1>
  <p class="lede">Consumer prices rose just 0.2% in 2024 — the second year in a row — while producer prices fell 2.2%. Unemployment averaged 5.1%, and per-capita disposable income reached ¥41,314.</p>
  ${yearPicker(state)}
  </section>
  <section class="kpi-grid">
  ${kpi(`CPI, ${state.year}`, `+${fmt(d.cpi, 1)}%`, "consumer prices, year on year", state.year === 2024 ? "core CPI +0.5%" : null, false)}
  ${kpi(`Unemployment, ${state.year}`, `${fmt(d.unemployment, 1)}%`, "urban surveyed rate, annual average", state.year === 2024 ? "12.56 m new urban jobs" : null, false)}
  ${kpi(`Disposable income, ${state.year}`, `¥${fmt(d.income, 0)}`, "per person, per year", state.year === 2024 ? "+5.3% nominal, +5.1% real" : null, false)}
  ${kpi(`Producer prices, 2024`, `−2.2%`, "PPI, year on year", "farm-gate prices −0.9%", true)}
  </section>
  <section class="grid-2">
  <div class="card">
  <h2>CPI, 2020–${state.year}</h2>
  <div class="chart-wrap">${barChart(YEARS.map(String), YEARS.map((y) => YEAR_DATA[y].cpi), { highlight: hi, color: "#a97b00", format: (v) => `+${fmt(v, 1)}%`, label: "Consumer price inflation by year" })}</div>
  <p class="chart-note">Inflation has stayed below 1% since 2022. In 2024 food, tobacco and alcohol prices fell 0.1% while services rose.</p>
  ${srcLine("NBS, Statistical Communiqué 2024, section I.")}
  </div>
  <div class="card">
  <h2>CPI by category, 2024</h2>
  <table class="data">
  <thead><tr><th>Category</th><th>Change on 2023</th></tr></thead>
  <tbody>${cpiRows}</tbody>
  </table>
  <p class="chart-note">Transport and communication was the biggest drag (−1.9%); other articles and services rose most (+3.8%).</p>
  ${srcLine("NBS, Statistical Communiqué 2024, Table 2.")}
  </div>
  </section>
  <section class="grid-2">
  <div class="card">
  <h2>Unemployment, 2020–${state.year}</h2>
  <div class="chart-wrap">${lineChart(YEARS.map(String), YEARS.map((y) => YEAR_DATA[y].unemployment), { highlight: hi, color: "#c8102e", format: (v) => `${fmt(v, 1)}%`, label: "Urban surveyed unemployment rate by year" })}</div>
  <p class="chart-note">The surveyed urban unemployment rate averaged 5.1% in 2024, 0.1 points lower than 2023. In December it was 5.1%; in the 31 major cities, 5.0%.</p>
  ${srcLine("NBS, Statistical Communiqué 2024, section I.")}
  </div>
  <div class="card">
  <h2>Incomes, 2024</h2>
  <ul class="fact-list">
  <li>National per-capita disposable income: <b>¥41,314</b> <span class="pill green">+5.3% nominal</span></li>
  <li>Urban residents: <b>¥54,188</b>; rural residents: <b>¥23,119</b></li>
  <li>Urban income is <b>2.34×</b> rural income</li>
  <li>Real income growth (+5.1%) kept pace with real GDP growth (+5.0%)</li>
  <li>Median per-capita disposable income: <b>¥34,745</b></li>
  </ul>
  <p class="chart-note">The urban–rural income ratio narrowed slightly: it was 2.39 in 2023.</p>
  ${srcLine("NBS, Statistical Communiqué 2024; median from NBS annual release.")}
  </div>
  </section>
  </div>`;
}
function tradeView(state) {
  const d = YEAR_DATA[state.year];
  const hi = YEARS.indexOf(state.year);
  const metric = state.tradeMetric || "total";
  const metricBtns = [["total", "Total trade"], ["exports", "Exports"], ["imports", "Imports"]].map(([k, label]) =>
    `<button class="tab-btn${metric === k ? " active" : ""}" data-trademetric="${k}" aria-pressed="${metric === k}">${label}</button>`).join("");
  const series = metric === "exports" ? YEARS.map((y) => YEAR_DATA[y].exports)
    : metric === "imports" ? YEARS.map((y) => YEAR_DATA[y].imports)
    : YEARS.map((y) => YEAR_DATA[y].trade);
  const metricValue = metric === "exports" ? d.exports : metric === "imports" ? d.imports : d.trade;
  const metricLabel = metric === "exports" ? "Exports" : metric === "imports" ? "Imports" : "Total goods trade";
  return `<div class="wrap">
  <section class="hero">
  <p class="eyebrow">Trade</p>
  <h1>The world's largest goods trader.</h1>
  <p class="lede">Goods trade reached a record ¥43.85 trillion in 2024 — exports ¥25.45 trillion, imports ¥18.39 trillion. ASEAN has been China's largest trading partner for five straight years.</p>
  ${yearPicker(state)}
  </section>
  <section class="kpi-grid">
  ${kpi(`${metricLabel}, ${state.year}`, `¥${fmt(metricValue, 2)} tn`, metric === "total" ? "goods trade, a record high" : `goods ${metric}, ${state.year}`, state.year === 2024 && metric === "total" ? "+5.0% on 2023" : null, false)}
  ${kpi(`Trade surplus, ${state.year}`, `¥${fmt(d.exports - d.imports, 2)} tn`, "exports minus imports of goods", state.year === 2024 ? "$991 bn at the 2024 average rate" : null, false)}
  ${kpi(`Services trade, 2024`, `¥7.52 tn`, "imports and exports of services", "+14.4% on 2023", false)}
  ${kpi(`FX reserves, end-2024`, `$3,202.4 bn`, "foreign exchange reserves", "avg. rate ¥7.1217 per US$", false)}
  </section>
  <div class="tabs" role="tablist" aria-label="Trade measure">${metricBtns}</div>
  <section class="grid-2">
  <div class="card">
  <h2>${metricLabel}, 2020–${state.year} (¥ trillion)</h2>
  <div class="chart-wrap">${barChart(YEARS.map(String), series, { highlight: hi, color: "#1d4e89", format: (v) => `¥${fmt(v, 1)}tn`, label: `${metricLabel} in trillion yuan by year` })}</div>
  <p class="chart-note">Trade dipped in 2023, then set a new record in 2024. Exports grew 7.1% and imports 2.3% in 2024.</p>
  ${srcLine("NBS, Statistical Communiqué 2024; General Administration of Customs.")}
  </div>
  <div class="card">
  <h2>Largest trading partners, 2024</h2>
  ${hbarRows(PARTNERS_2024.map((p) => ({ name: p.name, value: p.value, text: `¥${fmt(p.value, 2)} tn`, color: "#1d4e89" })))}
  <p class="chart-note">ASEAN is China's largest partner for the fifth straight year (¥6.99 tn, +7.7%). The EU follows at ¥5.60 tn (+0.4%) and the US at ¥4.90 tn (+3.7%).</p>
  <h3 style="margin-top:18px">Trade in 2024, by the numbers</h3>
  <ul class="fact-list">
  <li>Exports <b>¥25.45 tn</b> <span class="pill green">+7.1%</span> · imports <b>¥18.39 tn</b> <span class="pill green">+2.3%</span></li>
  <li>Services trade <b>¥7.52 tn</b> <span class="pill green">+14.4%</span></li>
  <li>Trade with Belt and Road partners: <b>¥22.07 tn</b>, half of all goods trade</li>
  </ul>
  ${srcLine("General Administration of Customs, 2024 annual release.")}
  </div>
  </section>
  <section class="card">
  <h2>The five-year trade table</h2>
  <table class="data">
  <thead><tr><th>Year</th><th>Total trade</th><th>Exports</th><th>Imports</th><th>Surplus</th></tr></thead>
  <tbody>
  ${YEARS.map((y) => { const r = YEAR_DATA[y]; return `<tr><td>${y}</td><td>¥${fmt(r.trade, 2)} tn</td><td>¥${fmt(r.exports, 2)} tn</td><td>¥${fmt(r.imports, 2)} tn</td><td>¥${fmt(r.exports - r.imports, 2)} tn</td></tr>`; }).join("")}
  </tbody>
  </table>
  ${srcLine("NBS annual data; 2024 preliminary.")}
  </section>
  </div>`;
}
function regionsView(state) {
  const total = 134908.4;
  const q = (state.regionFilter || "").trim().toLowerCase();
  let rows = REGIONS.map((r, i) => { const gdpBn = r.gdp / 10;
    return { ...r, rank: i + 1, gdpBn, share: (gdpBn / total) * 100 }; });
  if (q) rows = rows.filter((r) => r.name.toLowerCase().includes(q));
  const key = state.regionSort || "gdp";
  const dir = state.regionDir || -1;
  rows = [...rows].sort((a, b) => {
    if (key === "name") return dir * a.name.localeCompare(b.name);
    return dir * (a[key] - b[key]);
  });
  const arrow = (k) => (state.regionSort || "gdp") === k ? (dir === -1 ? " ▼" : " ▲") : "";
  const top10 = REGIONS.slice(0, 10);
  return `<div class="wrap">
  <section class="hero">
  <p class="eyebrow">Regions</p>
  <h1>Thirty-one economies in one country.</h1>
  <p class="lede">Guangdong alone is a ¥14.16 trillion economy — bigger than most countries. The top two provinces, Guangdong and Jiangsu, make up more than a fifth of national GDP. Click a column heading to sort; type to filter.</p>
  </section>
  <section class="grid-2">
  <div class="card">
  <h2>The ten largest provinces, 2024</h2>
  ${hbarRows(top10.map((r) => ({ name: r.name, value: r.gdp, text: `¥${fmt(r.gdp / 10000, 2)} tn`, color: "#c8102e" })))}
  <p class="chart-note">Guangdong has led the provinces for 36 straight years; Jiangsu is closing the gap. Zhejiang crossed ¥9 trillion for the first time.</p>
  </div>
  <div class="card">
  <h2>Regional blocs, 2024</h2>
  ${hbarRows(BLOCS_2024.slice(0, 4).map((b) => ({ name: `${b.name} (+${fmt(b.growth, 1)}%)`, value: b.value, text: `¥${fmt(b.value / 1000, 1)} tn`, color: "#1d4e89" })))}
  <p class="chart-note">The east holds just over half of GDP (¥70.24 tn). The Yangtze River Economic Belt (¥63.02 tn, +5.4%) and the Yangtze River Delta (¥33.17 tn, +5.5%) grew faster than the nation.</p>
  ${srcLine("NBS, Statistical Communiqué 2024, section I.")}
  </div>
  </section>
  <section class="card">
  <h2>All 31 provincial-level regions, 2024</h2>
  <div class="toolbar">
  <input type="search" id="region-search" placeholder="Filter regions — try “jiang”" value="${esc(state.regionFilter || "")}" aria-label="Filter regions">
  <span class="count" id="region-count">${rows.length} of 31 regions shown</span>
  </div>
  <div style="overflow-x:auto">
  <table class="data" id="region-table">
  <thead><tr>
  <th class="sortable" data-sort="rank">Rank${arrow("rank")}</th>
  <th class="sortable" data-sort="name">Region${arrow("name")}</th>
  <th class="sortable" data-sort="gdp">GDP (¥ bn)${arrow("gdp")}</th>
  <th class="sortable" data-sort="share">Share of China${arrow("share")}</th>
  <th class="sortable" data-sort="growth">Real growth${arrow("growth")}</th>
  </tr></thead>
  <tbody>
  ${rows.map((r) => `<tr><td>${r.rank}</td><td>${esc(r.name)}</td><td>¥${fmt(r.gdpBn, 0)}</td><td>${fmt(r.share, 2)}%</td><td>+${fmt(r.growth, 1)}%</td></tr>`).join("")}
  </tbody>
  </table>
  </div>
  <p class="chart-note">GDP at current prices, preliminary data from provincial statistical bulletins (Jan–Feb 2025). Shares are of national GDP, ¥134,908.4 bn. Tibet and Chongqing grew fastest (+6.3%); Shanxi slowest (+2.3%).</p>
  ${srcLine("Provincial statistical bulletins; NBS, Statistical Communiqué 2024.")}
  </section>
  </div>`;
}
function aboutView() {
  return `<div class="wrap">
  <section class="hero">
  <p class="eyebrow">About &amp; methods</p>
  <h1>Where every number comes from.</h1>
  <p class="lede">This site is an independent presentation of China's official statistics. It is not affiliated with the National Bureau of Statistics or any government body.</p>
  </section>
  <section class="grid-2">
  <div class="card">
  <h2>Sources</h2>
  <ul class="fact-list">
  <li><b>National Bureau of Statistics of China</b> — <em>Statistical Communiqué of the People's Republic of China on the 2024 National Economic and Social Development</em>, 28 February 2025. The source for GDP, population, prices, employment, trade and industry figures.</li>
  <li><b>Provincial statistical bulletins</b> (January–February 2025) — the source for all 31 provincial GDP figures.</li>
  <li><b>General Administration of Customs</b> — 2024 annual release for trading partners and Belt and Road trade.</li>
  </ul>
  </div>
  <div class="card">
  <h2>How to read the figures</h2>
  <ul class="fact-list">
  <li><b>¥</b> is the yuan (CNY). 2024 average rate: ¥7.1217 per US dollar.</li>
  <li><b>GDP at current prices</b> is nominal; <b>real growth</b> strips out price changes.</li>
  <li><b>2024 figures are preliminary</b> — the NBS revises them as more data arrives.</li>
  <li><b>pp</b> means percentage points; <b>‰</b> means per thousand.</li>
  <li>Provincial GDP sums differ slightly from national GDP: the NBS and provinces compile independently.</li>
  </ul>
  </div>
  </section>
  <section class="card">
  <h2>What this site does</h2>
  <p>Every page is a static file in this site's own folder. The charts are drawn by the site itself as SVG, from the figures stored in its data file — nothing is fetched from the internet, so the site works offline. The year picker re-renders every headline figure and chart; the regions table sorts and filters in place; the population tabs and the trade measure switcher change what is shown without reloading.</p>
  <p>Figures were checked against the NBS communiqué and the provincial bulletins as published in early 2025. Where a figure was later revised (for example after the 5th national economic census), the figure as first published is shown and noted.</p>
  ${srcLine("Compiled November 2026.")}
  </section>
  </div>`;
}
export const VIEWS = {
  "": overviewView,
  economy: economyView,
  population: populationView,
  prices: pricesView,
  trade: tradeView,
  regions: regionsView,
  about: aboutView,
};

