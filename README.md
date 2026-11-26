[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Dhanzganz/makefun-national-statistics-site-20261126/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Dhanzganz/makefun-national-statistics-site-20261126/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

# Statistik Nusantara — Angka Indonesia, Dijelaskan

A static national-statistics site for Indonesia, built from published
BPS (Statistics Indonesia) figures. Six hash-routed pages, hand-drawn canvas
charts, zero network requests, system fonts only.

## What it shows

- **Beranda** — the headline numbers for 2024, a 2025 update strip, and a
  metric switcher (population / growth / inflation) that redraws the chart.
- **Penduduk** — 281,6 million people in 2024, the 2010–2024 trend with a
  year-range toggle, and the full yearly table.
- **Ekonomi** — GDP Rp22.139 trillion, growth 5,03%, per-capita Rp78,6
  million, inflation, and the 2024 trade balance (surplus US$31,04 billion).
- **Masyarakat** — unemployment 4,91%, poverty 8,57% (24,06 million
  people), HDI 75,02, Gini 0,379, and the Rp595.242 poverty line.
- **Provinsi** — the ten most populous provinces hold 203,26 million people
  (72% of Indonesia), with search, three-way sorting, click-for-detail, and
  Java density.
- **Tentang** — sources and method: every figure is BPS, 2024 unless
  labelled 2025.

## Run it

```sh
node serve.ts
# open http://127.0.0.1:8080/
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, stdlib only) copies `app/` and `screenshots/` to the
output directory and writes `dossier.json` with the kit's vendored
`buildDossier`. Two runs produce byte-identical output.

## Layout

```
app/            the site (index.html, style.css, data.js, charts.js, views.js, main.js)
main.ts         submission entrypoint
serve.ts        local dev server
screenshots/    four real headless-Chrome renders
shots.json      screenshot manifest
vendor/         kit copy of makefun-frontend.ts (unchanged)
```

## License

MIT — see [LICENSE](LICENSE).
