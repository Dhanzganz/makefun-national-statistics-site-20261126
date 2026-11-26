// Statistik Nusantara — page views.
// One render function per hash route. Each returns an HTML string for the
// #page container; after the string is inserted, its `mount` hook draws
// the canvases and wires the controls. All copy is written for people
// looking up a figure, with the source year on every number.

import {
  population,
  economy,
  society,
  topProvinces,
  javaDensity,
  topTenShare,
  updates2025,
  SOURCE_NOTE,
  fmtId,
  fmtInt,
} from './data.js';
import { drawLine, drawBars, drawHBars } from './charts.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// --- shared bits ------------------------------------------------------------
function kpi(value, label, sub) {
  return `<article class="kpi"><p class="kpi-value">${value}</p><p class="kpi-label">${label}</p><p class="kpi-sub">${sub}</p></article>`;
}

function sourceLine(text = SOURCE_NOTE) {
  return `<p class="source">Sumber: ${esc(text)}</p>`;
}

function updateStrip() {
  const items = updates2025
    .map((u) => `<span class="strip-item"><b>${esc(u.label)}</b> ${esc(u.value)} <i>${esc(u.note)}</i></span>`)
    .join('');
  return `<section class="strip" aria-label="Pembaruan 2025"><span class="strip-tag">Terbaru · 2025</span>${items}</section>`;
}

function chartCard(id, title, note) {
  return `<figure class="chart-card"><figcaption><h3>${title}</h3><p>${note}</p></figcaption><canvas id="${id}" height="240" aria-label="${title}"></canvas></figure>`;
}

// --- Beranda ----------------------------------------------------------------
function home() {
  return `
  <section class="hero">
    <p class="eyebrow">Badan Pusat Statistik · Data 2024</p>
    <h1>Angka Indonesia,<br>dijelaskan.</h1>
    <p class="lede">Penduduk, ekonomi, dan kesejahteraan 281,6 juta jiwa — diringkas dari
    publikasi resmi BPS, dengan grafik yang bisa dibaca sekilas dan angka yang
    bisa dilacak ke sumbernya.</p>
    <p class="hero-cta"><a class="btn" href="#/penduduk">Lihat penduduk →</a>
    <a class="btn btn-ghost" href="#/ekonomi">Lihat ekonomi →</a></p>
  </section>
  ${updateStrip()}
  <section class="kpis" aria-label="Angka utama 2024">
    ${kpi('281,6 jt', 'Penduduk', '2024 · naik dari 278,7 jt pada 2023')}
    ${kpi('5,03%', 'Pertumbuhan ekonomi', 'PDB Rp22.139 triliun, 2024')}
    ${kpi('4,91%', 'Pengangguran', 'Agustus 2024 · terendah sejak 2020')}
    ${kpi('8,57%', 'Kemiskinan', 'September 2024 · 24,06 juta jiwa')}
    ${kpi('75,02', 'Indeks Pembangunan Manusia', '2024 · naik dari 74,39')}
    ${kpi('US$31,04 M', 'Surplus perdagangan', 'Ekspor US$264,70 M, 2024')}
  </section>
  <section>
    <h2>Satu angka, tiga cerita</h2>
    <p class="section-intro">Pilih indikatornya — grafik di bawah berganti mengikuti pilihan Anda.</p>
    <div class="switcher" role="group" aria-label="Pilih indikator">
      <button type="button" data-metric="penduduk" class="active">Penduduk</button>
      <button type="button" data-metric="pertumbuhan">Pertumbuhan</button>
      <button type="button" data-metric="inflasi">Inflasi</button>
    </div>
    <div id="home-chart-wrap">${chartCard('home-chart', 'Penduduk Indonesia 2010–2024', 'Juta jiwa · BPS')}</div>
    <p id="home-chart-note" class="chart-note">Penduduk tumbuh dari 237,64 juta (2010) menjadi 281,60 juta (2024).</p>
  </section>
  <section>
    <h2>Sepuluh provinsi menampung 72% penduduk</h2>
    <p class="section-intro">Jawa Barat, Jawa Timur, dan Jawa Tengah saja sudah 130,16 juta jiwa —
    hampir setengah Indonesia. <a href="#/provinsi">Buka peta provinsi →</a></p>
    ${chartCard('home-province-chart', 'Provinsi terpadat 2024', 'Juta jiwa · BPS')}
  </section>
  ${sourceLine()}`;
}

const HOME_METRICS = {
  penduduk: {
    title: 'Penduduk Indonesia 2010–2024',
    note: 'Juta jiwa · BPS',
    caption: 'Penduduk tumbuh dari 237,64 juta (2010) menjadi 281,60 juta (2024).',
    points: population.trend,
    kind: 'line',
  },
  pertumbuhan: {
    title: 'Pertumbuhan ekonomi 2020–2025',
    note: 'Persen, tahun ke tahun · BPS',
    caption: 'Kontraksi −2,07% pada 2020, lalu pulih di atas 5% sejak 2022.',
    points: economy.growth,
    kind: 'bar',
  },
  inflasi: {
    title: 'Inflasi 2020–2024',
    note: 'Persen, year-on-year · BPS',
    caption: 'Inflasi memuncak 5,51% pada 2022, lalu kembali ke 1,57% pada 2024.',
    points: economy.inflation,
    kind: 'bar',
  },
};

function mountHome() {
  const wrap = document.getElementById('home-chart-wrap');
  const note = document.getElementById('home-chart-note');
  const canvas = document.getElementById('home-chart');
  const draw = (key) => {
    const m = HOME_METRICS[key];
    const card = wrap.querySelector('figcaption');
    card.querySelector('h3').textContent = m.title;
    card.querySelector('p').textContent = m.note;
    canvas.setAttribute('aria-label', m.title);
    if (m.kind === 'line') drawLine(canvas, m.points);
    else drawBars(canvas, m.points);
    note.textContent = m.caption;
  };
  draw('penduduk');
  document.querySelectorAll('.switcher button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.switcher button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      draw(btn.dataset.metric);
    });
  });
  drawHBars(document.getElementById('home-province-chart'), topProvinces);
}

// --- Penduduk ---------------------------------------------------------------
function penduduk() {
  const rows = population.trend
    .map((p) => `<tr><td>${p.year}</td><td>${fmtId(p.value)} jt</td></tr>`)
    .join('');
  return `
  <section class="page-head">
    <p class="eyebrow">Penduduk</p>
    <h1>281,6 juta jiwa — dan terus bertambah</h1>
    <p class="lede">Indonesia adalah negara terpadat keempat di dunia. Lebih dari separuh
    penduduknya — 55,93% — tinggal di Pulau Jawa, yang luasnya hanya sekitar
    7% wilayah daratan.</p>
  </section>
  <section class="kpis">
    ${kpi('281,6 jt', 'Penduduk 2024', 'BPS · naik 2,9 jt dari 2023')}
    ${kpi('55,93%', 'Tinggal di Jawa', 'Sekitar 157,5 juta jiwa')}
    ${kpi('72,26 th', 'Harapan hidup', '2024 · BPS')}
    ${kpi('152,1 jt', 'Angkatan kerja', '2024 · BPS')}
  </section>
  <section>
    <h2>Pertumbuhan penduduk</h2>
    <p class="section-intro">Tampilkan seluruh rentang 2010–2024, atau fokus pada lima tahun terakhir.</p>
    <div class="switcher" role="group" aria-label="Rentang tahun">
      <button type="button" data-range="all" class="active">2010–2024</button>
      <button type="button" data-range="recent">2020–2024</button>
    </div>
    ${chartCard('pop-chart', 'Penduduk 2010–2024', 'Juta jiwa · BPS')}
    <table class="data-table"><thead><tr><th>Tahun</th><th>Penduduk</th></tr></thead><tbody>${rows}</tbody></table>
  </section>
  ${sourceLine()}`;
}

function mountPenduduk() {
  const canvas = document.getElementById('pop-chart');
  const draw = (range) => {
    const points = range === 'recent' ? population.trend.filter((p) => p.year >= 2020) : population.trend;
    drawLine(canvas, points);
  };
  draw('all');
  document.querySelectorAll('[data-range]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-range]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      draw(btn.dataset.range);
    });
  });
}

// --- Ekonomi ----------------------------------------------------------------
function ekonomi() {
  const growthRows = economy.growth.map((p) => `<tr><td>${p.year}</td><td>${fmtId(p.value)}%</td></tr>`).join('');
  const gdpRows = economy.nominalGdp.map((p) => `<tr><td>${p.year}</td><td>Rp${fmtInt(p.value)} T</td></tr>`).join('');
  return `
  <section class="page-head">
    <p class="eyebrow">Ekonomi</p>
    <h1>PDB Rp22.139 triliun, tumbuh 5,03%</h1>
    <p class="lede">Ekonomi Indonesia 2024 setara Rp78,6 juta per orang (US$4.960,3).
    Perdagangan luar negeri mencatat surplus US$31,04 miliar.</p>
  </section>
  <section class="kpis">
    ${kpi('Rp22.139 T', 'PDB nominal 2024', 'Tumbuh 5,03% riil')}
    ${kpi('Rp78,6 jt', 'PDB per kapita', 'US$4.960,3 · 2024')}
    ${kpi('1,57%', 'Inflasi 2024', 'Turun dari 2,61% pada 2023')}
    ${kpi('US$264,70 M', 'Ekspor 2024', 'Non-migas US$248,83 M')}
  </section>
  <section class="charts-grid">
    ${chartCard('growth-chart', 'Pertumbuhan ekonomi 2020–2025', 'Persen · BPS')}
    ${chartCard('gdp-chart', 'PDB nominal 2020–2024', 'Rp triliun · BPS')}
    ${chartCard('inflation-chart', 'Inflasi 2020–2024', 'Persen, year-on-year · BPS')}
  </section>
  <section>
    <h2>Perdagangan luar negeri 2024</h2>
    <table class="data-table">
      <thead><tr><th>Pos</th><th>Nilai</th></tr></thead>
      <tbody>
        <tr><td>Ekspor</td><td>US$264,70 miliar</td></tr>
        <tr><td>Ekspor non-migas</td><td>US$248,83 miliar</td></tr>
        <tr><td>Impor</td><td>US$233,66 miliar</td></tr>
        <tr><td><b>Surplus</b></td><td><b>US$31,04 miliar</b></td></tr>
      </tbody>
    </table>
  </section>
  <section class="tables-two">
    <div><h3>Pertumbuhan per tahun</h3>
    <table class="data-table"><thead><tr><th>Tahun</th><th>Pertumbuhan</th></tr></thead><tbody>${growthRows}</tbody></table></div>
    <div><h3>PDB nominal</h3>
    <table class="data-table"><thead><tr><th>Tahun</th><th>PDB</th></tr></thead><tbody>${gdpRows}</tbody></table></div>
  </section>
  ${sourceLine()}`;
}

function mountEkonomi() {
  drawBars(document.getElementById('growth-chart'), economy.growth);
  drawBars(document.getElementById('gdp-chart'), economy.nominalGdp);
  drawBars(document.getElementById('inflation-chart'), economy.inflation);
}

// --- Masyarakat -------------------------------------------------------------
function masyarakat() {
  const povRows = society.poverty.map((p) => `<tr><td>${p.year}</td><td>${fmtId(p.value)}%</td></tr>`).join('');
  return `
  <section class="page-head">
    <p class="eyebrow">Masyarakat</p>
    <h1>Pengangguran turun, kemiskinan menyusut</h1>
    <p class="lede">Tingkat pengangguran Agustus 2024 sebesar 4,91% — terendah dalam lima
    tahun. Kemiskinan September 2024 sebesar 8,57%, atau 24,06 juta jiwa.</p>
  </section>
  <section class="kpis">
    ${kpi('4,91%', 'Pengangguran', 'Agustus 2024 · TPT')}
    ${kpi('8,57%', 'Kemiskinan', 'September 2024 · 24,06 jt jiwa')}
    ${kpi('75,02', 'IPM', '2024 · kategori tinggi')}
    ${kpi('0,379', 'Rasio Gini', 'Maret 2024 · ketimpangan')}
  </section>
  <section class="charts-grid">
    ${chartCard('unemp-chart', 'Pengangguran 2020–2024', 'Persen, Agustus · BPS')}
    ${chartCard('poverty-chart', 'Kemiskinan 2019–2024', 'Persen · BPS')}
    ${chartCard('hdi-chart', 'IPM 2020–2024', 'Indeks Pembangunan Manusia · BPS')}
  </section>
  <section>
    <h2>Garis kemiskinan</h2>
    <p class="section-intro">Pada September 2024, garis kemiskinan adalah
    <b>Rp595.242 per kapita per bulan</b>. Seseorang dikategorikan miskin bila
    pengeluaran bulanannya di bawah angka itu.</p>
    <table class="data-table"><thead><tr><th>Tahun</th><th>Tingkat kemiskinan</th></tr></thead><tbody>${povRows}</tbody></table>
  </section>
  <section>
    <h2>Membaca angkanya</h2>
    <ul class="read-list">
      <li><b>Pengangguran 4,91%</b> berarti sekitar 7,47 juta orang dari angkatan kerja 152,1 juta sedang mencari pekerjaan.</li>
      <li><b>IPM 75,02</b> masuk kategori tinggi — didorong harapan hidup 72,26 tahun dan rata-rata lama sekolah yang terus naik.</li>
      <li><b>Gini 0,379</b> menunjukkan ketimpangan pengeluaran yang moderat; angka di bawah 0,4 umumnya dibaca sebagai ketimpangan rendah–sedang.</li>
    </ul>
  </section>
  ${sourceLine()}`;
}

function mountMasyarakat() {
  drawBars(document.getElementById('unemp-chart'), society.unemployment);
  drawLine(document.getElementById('poverty-chart'), society.poverty);
  drawLine(document.getElementById('hdi-chart'), society.hdi);
}

// --- Provinsi ---------------------------------------------------------------
function provinsi() {
  return `
  <section class="page-head">
    <p class="eyebrow">Provinsi</p>
    <h1>Sepuluh provinsi, 203,3 juta jiwa</h1>
    <p class="lede">Sepuluh provinsi terpadat menampung <b>203,26 juta jiwa — 72% penduduk
    Indonesia</b>. Tiga provinsi di Jawa saja sudah hampir setengahnya.</p>
  </section>
  <section class="kpis">
    ${kpi('203,26 jt', 'Sepuluh provinsi teratas', '72% penduduk Indonesia')}
    ${kpi('50,35 jt', 'Jawa Barat', 'Provinsi terpadat, 2024')}
    ${kpi('16.165', 'DKI Jakarta', 'Jiwa per km² — terpadat di Jawa')}
    ${kpi('55,93%', 'Penduduk di Jawa', '6 provinsi di Pulau Jawa')}
  </section>
  <section>
    <h2>Cari dan urutkan provinsi</h2>
    <p class="section-intro">Ketik nama provinsi, pilih urutan, lalu klik barisnya untuk detail.</p>
    <div class="prov-tools">
      <label> Cari <input id="prov-search" type="search" placeholder="Misal: Jawa, Sumatera…" autocomplete="off"></label>
      <label> Urutkan
        <select id="prov-sort">
          <option value="pop-desc">Penduduk: terbanyak dulu</option>
          <option value="pop-asc">Penduduk: tersedikit dulu</option>
          <option value="name">Nama: A–Z</option>
        </select>
      </label>
    </div>
    <table class="data-table prov-table">
      <thead><tr><th>#</th><th>Provinsi</th><th>Penduduk (jt)</th><th>Pangsa</th></tr></thead>
      <tbody id="prov-body"></tbody>
    </table>
    <aside id="prov-detail" class="detail" aria-live="polite">
      <p>Klik salah satu provinsi di atas untuk melihat detailnya di sini.</p>
    </aside>
  </section>
  <section>
    <h2>Kepadatan di Pulau Jawa</h2>
    <p class="section-intro">DKI Jakarta 16.165 jiwa/km² — lebih dari sepuluh kali provinsi
    terpadat kedua. Jawa adalah pulau terpadat di Indonesia.</p>
    ${chartCard('density-chart', 'Kepadatan penduduk di Jawa', 'Jiwa per km² · BPS 2024')}
    <table class="data-table">
      <thead><tr><th>Provinsi</th><th>Kepadatan (jiwa/km²)</th></tr></thead>
      <tbody>${javaDensity.map((d) => `<tr><td>${esc(d.name)}</td><td>${fmtInt(d.density)}</td></tr>`).join('')}</tbody>
    </table>
  </section>
  ${sourceLine()}`;
}

function mountProvinsi() {
  const body = document.getElementById('prov-body');
  const search = document.getElementById('prov-search');
  const sort = document.getElementById('prov-sort');
  const detail = document.getElementById('prov-detail');

  const render = () => {
    const q = search.value.trim().toLowerCase();
    let list = topProvinces.filter((p) => p.name.toLowerCase().includes(q));
    if (sort.value === 'pop-asc') list = [...list].sort((a, b) => a.pop - b.pop);
    else if (sort.value === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'id'));
    else list = [...list].sort((a, b) => b.pop - a.pop);
    body.innerHTML = list.length
      ? list
          .map(
            (p, i) =>
              `<tr data-name="${esc(p.name)}" tabindex="0"><td>${i + 1}</td><td>${esc(p.name)}</td><td>${fmtId(p.pop)}</td><td>${fmtId((p.pop / population.total2024) * 100, 1)}%</td></tr>`,
          )
          .join('')
      : '<tr><td colspan="4">Tidak ada provinsi yang cocok. Coba kata kunci lain.</td></tr>';
  };

  const showDetail = (name) => {
    const p = topProvinces.find((x) => x.name === name);
    if (!p) return;
    const share = ((p.pop / population.total2024) * 100).toFixed(1).replace('.', ',');
    const rank = topProvinces.indexOf(p) + 1;
    detail.innerHTML = `<h3>${esc(p.name)}</h3>
      <p><b>${fmtId(p.pop)} juta jiwa</b> pada 2024 — peringkat ke-${rank} terpadat di Indonesia,
      ${share}% dari total penduduk nasional.</p>
      <p>Sepuluh provinsi teratas bersama-sama menampung 203,26 juta jiwa (72%).
      ${esc(p.name)} menyumbang ${fmtId((p.pop / topTenShare.sum) * 100, 1)}% dari kelompok sepuluh besar itu.</p>`;
  };

  body.addEventListener('click', (e) => {
    const row = e.target.closest('tr[data-name]');
    if (row) showDetail(row.dataset.name);
  });
  body.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const row = e.target.closest('tr[data-name]');
      if (row) showDetail(row.dataset.name);
    }
  });
  search.addEventListener('input', render);
  sort.addEventListener('change', render);
  render();
  drawHBars(document.getElementById('density-chart'), javaDensity, { labelWidth: 120 });
}

// --- Tentang ----------------------------------------------------------------
function tentang() {
  return `
  <section class="page-head">
    <p class="eyebrow">Tentang</p>
    <h1>Angka yang bisa dilacak</h1>
    <p class="lede">Statistik Nusantara adalah situs ringkas angka-angka Indonesia. Situs ini
    bukan situs resmi BPS — ia merangkum publikasi resmi BPS agar mudah dibaca.</p>
  </section>
  <section>
    <h2>Sumber dan metode</h2>
    <ul class="read-list">
      <li><b>Sumber tunggal: Badan Pusat Statistik (BPS).</b> Penduduk dari Sensus dan
      proyeksi penduduk; PDB, pertumbuhan, dan inflasi dari neraca nasional dan IHK;
      pengangguran dari Sakernas Agustus; kemiskinan dari Susenas; IPM dari publikasi IPM.</li>
      <li><b>Tahun acuan 2024</b> kecuali yang berlabel 2025 pada strip pembaruan di beranda.</li>
      <li><b>Pembulatan:</b> angka ditampilkan apa adanya dari BPS; jumlah provinsi
      (203,26 juta) adalah penjumlahan sepuluh angka provinsi yang dibulatkan.</li>
      <li><b>Tanpa pelacakan:</b> situs ini statis, tidak memuat apa pun dari internet,
      dan tidak menyimpan data pengunjung.</li>
    </ul>
  </section>
  <section>
    <h2>Jelajahi lagi</h2>
    <p class="section-intro">Enam halaman, satu cerita: <a href="#/">Beranda</a> ·
    <a href="#/penduduk">Penduduk</a> · <a href="#/ekonomi">Ekonomi</a> ·
    <a href="#/masyarakat">Masyarakat</a> · <a href="#/provinsi">Provinsi</a>.</p>
  </section>
  ${sourceLine('Badan Pusat Statistik — bps.go.id. Angka 2025 pada strip beranda berasal dari rilis BPS 2025.')}`;
}

// --- Router table -----------------------------------------------------------
export const routes = {
  '/': { render: home, mount: mountHome, title: 'Beranda' },
  '/penduduk': { render: penduduk, mount: mountPenduduk, title: 'Penduduk' },
  '/ekonomi': { render: ekonomi, mount: mountEkonomi, title: 'Ekonomi' },
  '/masyarakat': { render: masyarakat, mount: mountMasyarakat, title: 'Masyarakat' },
  '/provinsi': { render: provinsi, mount: mountProvinsi, title: 'Provinsi' },
  '/tentang': { render: tentang, mount: null, title: 'Tentang' },
};
