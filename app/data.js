// All figures from the National Bureau of Statistics of China:
// Statistical Communiqué on the 2024 National Economic and Social
// Development (28 Feb 2025) and provincial statistical bulletins.
// GDP at current prices, as first published; 2024 figures preliminary.
export const YEARS = [2020, 2021, 2022, 2023, 2024];
export const YEAR_DATA = {
2020: { gdp: 101.36, gdpGrowth: 2.2, population: 1411.78, cpi: 2.5,
  unemployment: 5.6, trade: 32.16, exports: 17.93, imports: 14.22,
  retail: 39.20, income: 32189, grain: 669.49, urbanisation: 63.89 },
2021: { gdp: 114.92, gdpGrowth: 8.1, population: 1412.60, cpi: 0.9,
  unemployment: 5.1, trade: 39.10, exports: 21.73, imports: 17.37,
  retail: 44.08, income: 35128, grain: 682.85, urbanisation: 64.72 },
2022: { gdp: 121.02, gdpGrowth: 3.0, population: 1411.75, cpi: 2.0,
  unemployment: 5.6, trade: 42.07, exports: 23.97, imports: 18.10,
  retail: 43.97, income: 36883, grain: 686.53, urbanisation: 65.22 },
2023: { gdp: 126.06, gdpGrowth: 5.2, population: 1409.67, cpi: 0.2,
  unemployment: 5.2, trade: 41.76, exports: 23.77, imports: 17.99,
  retail: 47.15, income: 39218, grain: 695.41, urbanisation: 66.16 },
2024: { gdp: 134.91, gdpGrowth: 5.0, population: 1408.28, cpi: 0.2,
  unemployment: 5.1, trade: 43.85, exports: 25.45, imports: 18.39,
  retail: 48.79, income: 41314, grain: 706.50, urbanisation: 67.00 },
};
export const GDP_PER_CAPITA_2024 = 95749;
export const QUARTERLY_GROWTH_2024 = [
  { q: "Q1", growth: 5.3 }, { q: "Q2", growth: 4.7 },
  { q: "Q3", growth: 4.6 }, { q: "Q4", growth: 5.4 },
];
export const SECTORS_2024 = [
  { name: "Primary industry", value: 9141.4, share: 6.8, growth: 3.5 },
  { name: "Secondary industry", value: 49208.7, share: 36.5, growth: 5.3 },
  { name: "Tertiary industry", value: 76558.3, share: 56.7, growth: 5.0 },
];
export const INDUSTRY_2024 = [
  { label: "Industrial value added", value: "¥40,544 bn", change: "+5.7%" },
  { label: "Above-scale industrial value added", value: "—", change: "+5.8%" },
  { label: "High-tech manufacturing", value: "16.3% of above-scale", change: "+8.9%" },
  { label: "Equipment manufacturing", value: "34.6% of above-scale", change: "+7.7%" },
  { label: "New-energy vehicle output", value: "13.17 m vehicles", change: "+38.7%" },
  { label: "Solar cell output", value: "0.68 bn kW", change: "+15.7%" },
  { label: "R&D spending", value: "¥3.61 tn (2.68% of GDP)", change: "+8.3%" },
  { label: "Grain output", value: "706.50 m tonnes", change: "+1.6%" },
];
export const AGE_GROUPS_2024 = [
  { name: "Aged 0–15", value: 239.99, share: 17.1 },
  { name: "Aged 16–59", value: 857.98, share: 60.9 },
  { name: "Aged 60 and above", value: 310.31, share: 22.0 },
  { name: "of which, aged 65+", value: 220.23, share: 15.6 },
];
export const POP_2024 = {
  urban: 943.50, rural: 464.78, male: 719.09, female: 689.19,
  births: 9.54, deaths: 10.93, birthRate: 6.77, deathRate: 7.76,
  naturalRate: -0.99, employed: 734.39, urbanEmployed: 473.45,
  newUrbanJobs: 12.56, migrantWorkers: 299.73,
};
export const CPI_CATEGORIES_2024 = [
  { name: "Food, tobacco & alcohol", change: -0.1 },
  { name: "Clothing", change: 1.4 },
  { name: "Housing", change: 0.1 },
  { name: "Articles & services for daily use", change: 0.5 },
  { name: "Transport & communication", change: -1.9 },
  { name: "Education, culture & recreation", change: 1.5 },
  { name: "Medical services & health care", change: 1.3 },
  { name: "Other articles & services", change: 3.8 },
];
export const INCOME_2024 = {
  national: 41314, urban: 54188, rural: 23119,
  nominalGrowth: 5.3, realGrowth: 5.1,
};
export const TRADE_2024 = {
  total: 43.85, exports: 25.45, imports: 18.39, surplus: 7.06,
  services: 7.52, servicesGrowth: 14.4, fxReserves: 3202.4,
  exchangeRate: 7.1217,
};
export const PARTNERS_2024 = [
  { name: "ASEAN", value: 6.99, change: 7.7 },
  { name: "European Union", value: 5.60, change: 0.4 },
  { name: "United States", value: 4.90, change: 3.7 },
];
// Provincial GDP, 2024, preliminary (¥100 million / 亿), provincial bulletins.
export const REGIONS = [
  { name: "Guangdong", gdp: 141634, growth: 3.5 },
  { name: "Jiangsu", gdp: 137008, growth: 5.8 },
  { name: "Shandong", gdp: 98566, growth: 5.7 },
  { name: "Zhejiang", gdp: 90131, growth: 5.5 },
  { name: "Sichuan", gdp: 64649, growth: 5.7 },
  { name: "Henan", gdp: 63522, growth: 5.1 },
  { name: "Hubei", gdp: 60011, growth: 5.8 },
  { name: "Fujian", gdp: 57702, growth: 5.5 },
  { name: "Shanghai", gdp: 53968, growth: 5.0 },
  { name: "Hunan", gdp: 53271, growth: 4.5 },
  { name: "Anhui", gdp: 50683, growth: 5.8 },
  { name: "Beijing", gdp: 49846, growth: 5.2 },
  { name: "Hebei", gdp: 47528, growth: 5.4 },
  { name: "Shaanxi", gdp: 35502, growth: 5.3 },
  { name: "Jiangxi", gdp: 34202, growth: 5.1 },
  { name: "Liaoning", gdp: 32505, growth: 5.2 },
  { name: "Chongqing", gdp: 32193, growth: 6.3 },
  { name: "Yunnan", gdp: 31503, growth: 3.3 },
  { name: "Guangxi", gdp: 28667, growth: 4.2 },
  { name: "Inner Mongolia", gdp: 26599, growth: 5.8 },
  { name: "Shanxi", gdp: 25472, growth: 2.3 },
  { name: "Guizhou", gdp: 22667, growth: 5.3 },
  { name: "Xinjiang", gdp: 21699, growth: 6.1 },
  { name: "Tianjin", gdp: 18024, growth: 5.1 },
  { name: "Heilongjiang", gdp: 16491, growth: 5.0 },
  { name: "Jilin", gdp: 14614, growth: 3.2 },
  { name: "Gansu", gdp: 13002, growth: 5.8 },
  { name: "Hainan", gdp: 7938, growth: 3.5 },
  { name: "Ningxia", gdp: 5503, growth: 5.1 },
  { name: "Qinghai", gdp: 4101, growth: 5.0 },
  { name: "Tibet", gdp: 2761, growth: 6.3 },
];
export const BLOCS_2024 = [
  { name: "Eastern region", value: 70235.6, growth: 5.0 },
  { name: "Central region", value: 28715.6, growth: 5.0 },
  { name: "Western region", value: 28735.0, growth: 5.2 },
  { name: "Northeastern region", value: 6345.1, growth: 4.4 },
  { name: "Beijing–Tianjin–Hebei", value: 11539.4, growth: 5.2 },
  { name: "Yangtze River Economic Belt", value: 63022.8, growth: 5.4 },
  { name: "Yangtze River Delta", value: 33169.1, growth: 5.5 },
];
