// Statistik Nusantara — data layer.
// Every figure below is a published BPS (Statistics Indonesia) figure.
// Years are given with each series; 2024 is the reference year unless a
// value is explicitly labelled 2025.

export const SOURCE_NOTE = 'Badan Pusat Statistik (BPS), 2024 — kecuali yang berlabel 2025.';

// --- Population -------------------------------------------------------------
export const population = {
  total2024: 281.6, // million people
  unit: 'juta jiwa',
  // census / intercensal estimates, millions
  trend: [
    { year: 2010, value: 237.64 },
    { year: 2015, value: 255.59 },
    { year: 2020, value: 270.2 },
    { year: 2021, value: 272.68 },
    { year: 2022, value: 275.77 },
    { year: 2023, value: 278.7 },
    { year: 2024, value: 281.6 },
  ],
  javaShare: 55.93, // % of the population living on Java
  lifeExpectancy: 72.26, // years
  labourForce: 152.1, // million people
};

// --- Economy ----------------------------------------------------------------
export const economy = {
  gdpNominal2024: 22139, // Rp trillion
  growth2024: 5.03, // %
  perCapitaIdr: 78.6, // Rp million
  perCapitaUsd: 4960.3,
  // real GDP growth, %
  growth: [
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.69 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
    { year: 2025, value: 5.11 },
  ],
  // nominal GDP, Rp trillion
  nominalGdp: [
    { year: 2020, value: 15443 },
    { year: 2021, value: 16977 },
    { year: 2022, value: 19588 },
    { year: 2023, value: 20892 },
    { year: 2024, value: 22139 },
  ],
  // CPI inflation, % year on year
  inflation: [
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
  ],
  trade2024: {
    exports: 264.7, // US$ billion
    nonOilExports: 248.83,
    imports: 233.66,
    surplus: 31.04,
  },
};

// --- Society ----------------------------------------------------------------
export const society = {
  unemploymentAug2024: 4.91, // % (TPT, August)
  unemployment: [
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
  ],
  povertySep2024: 8.57, // %
  povertyPeople: 24.06, // million people
  poverty: [
    { year: 2019, value: 9.22 },
    { year: 2020, value: 10.19 },
    { year: 2021, value: 9.71 },
    { year: 2022, value: 9.57 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 8.57 },
  ],
  povertyLine: 595242, // Rp per capita per month, Sep 2024
  hdi2024: 75.02, // IPM
  hdi: [
    { year: 2020, value: 71.94 },
    { year: 2021, value: 72.29 },
    { year: 2022, value: 73.37 },
    { year: 2023, value: 74.39 },
    { year: 2024, value: 75.02 },
  ],
  giniMar2024: 0.379,
};

// --- Provinces --------------------------------------------------------------
// Ten most populous provinces, 2024, millions of people.
export const topProvinces = [
  { name: 'Jawa Barat', pop: 50.35 },
  { name: 'Jawa Timur', pop: 41.92 },
  { name: 'Jawa Tengah', pop: 37.89 },
  { name: 'Sumatera Utara', pop: 15.59 },
  { name: 'Banten', pop: 12.43 },
  { name: 'DKI Jakarta', pop: 10.68 },
  { name: 'Sulawesi Selatan', pop: 9.5 },
  { name: 'Lampung', pop: 9.4 },
  { name: 'Sumatera Selatan', pop: 8.8 },
  { name: 'Riau', pop: 6.7 },
];

// Population density on Java, people per km².
export const javaDensity = [
  { name: 'DKI Jakarta', density: 16165 },
  { name: 'Jawa Barat', density: 1359 },
  { name: 'Banten', density: 1329 },
  { name: 'DI Yogyakarta', density: 1193 },
  { name: 'Jawa Tengah', density: 1104 },
  { name: 'Jawa Timur', density: 870 },
];

// Share of the national population held by the ten provinces above.
export const topTenShare = {
  sum: 203.26, // million people
  percent: 72,
};

// --- 2025 update strip ------------------------------------------------------
// Every item here is a 2025 figure and is always labelled as such on screen.
export const updates2025 = [
  { label: 'Penduduk', value: '284,44 jt', note: '2025' },
  { label: 'Pertumbuhan ekonomi', value: '5,11%', note: '2025' },
  { label: 'PDB nominal', value: 'Rp23.821,1 T', note: '2025' },
  { label: 'PDB per kapita', value: 'Rp83,7 jt', note: '2025' },
  { label: 'Kemiskinan', value: '8,47%', note: 'Mar 2025' },
  { label: 'IPM', value: '75,90', note: '2025' },
];

// Indonesian number formatting helpers, shared by the views.
export function fmtId(value, decimals = 2) {
  return value.toLocaleString('id-ID', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function fmtInt(value) {
  return value.toLocaleString('id-ID');
}
