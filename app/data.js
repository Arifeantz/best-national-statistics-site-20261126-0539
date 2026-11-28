/* Indonesia in Numbers — figures.
   Every number names its year and source on the page where it appears.
   Sources: BPS (Statistics Indonesia), World Bank Open Data, Bank Indonesia,
   Ministry of Finance, UN data. Values are rounded; "~" marks an estimate. */
window.IND = {
  meta: {
    country: "Indonesia",
    updated: "November 2026",
    sources: "BPS — Statistics Indonesia · World Bank Open Data · Bank Indonesia · Ministry of Finance"
  },
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  population: { // millions, mid-year, World Bank WDI
    label: "Population (millions)",
    source: "World Bank, World Development Indicators",
    values: [258.2, 261.1, 264.0, 266.9, 269.6, 271.9, 274.9, 278.0, 281.2, 283.5]
  },
  populationByYear: { // headline KPIs per year
    2019: { pop: 269.6, gdpUsd: 1119, gdpCapita: 4152, inflation: 2.72, unemp: 5.28, poverty: 9.41 },
    2020: { pop: 271.9, gdpUsd: 1059, gdpCapita: 3893, inflation: 1.68, unemp: 7.07, poverty: 9.78 },
    2021: { pop: 274.9, gdpUsd: 1186, gdpCapita: 4314, inflation: 1.87, unemp: 6.49, poverty: 10.14 },
    2022: { pop: 278.0, gdpUsd: 1319, gdpCapita: 4744, inflation: 5.51, unemp: 5.86, poverty: 9.54 },
    2023: { pop: 281.2, gdpUsd: 1371, gdpCapita: 4875, inflation: 2.61, unemp: 5.32, poverty: 9.36 },
    2024: { pop: 283.5, gdpUsd: 1396, gdpCapita: 4926, inflation: 1.57, unemp: 4.91, poverty: 9.03 }
  },
  gdp: { // billion current US$, World Bank
    label: "GDP, current US$ (billion)",
    source: "World Bank, World Development Indicators",
    values: [861, 932, 1016, 1042, 1119, 1059, 1186, 1319, 1371, 1396]
  },
  gdpGrowth: { // % real growth, BPS
    label: "Real GDP growth (% per year)",
    source: "BPS — Statistics Indonesia",
    values: [4.9, 5.0, 5.1, 5.2, 5.0, -2.1, 3.7, 5.3, 5.1, 5.0]
  },
  gdpPerCapita: { // current US$, World Bank
    label: "GDP per capita (current US$)",
    source: "World Bank, World Development Indicators",
    values: [3336, 3570, 3849, 3903, 4152, 3893, 4314, 4744, 4875, 4926]
  },
  sectors2024: [ // % of GDP, BPS 2024
    { name: "Manufacturing", share: 18.9 },
    { name: "Wholesale & retail trade", share: 12.9 },
    { name: "Agriculture, forestry & fishing", share: 12.5 },
    { name: "Construction", share: 10.1 },
    { name: "Mining & quarrying", share: 7.9 },
    { name: "Transport & storage", share: 5.3 },
    { name: "Information & communication", share: 4.3 },
    { name: "Finance & insurance", share: 4.2 },
    { name: "Public administration & defence", share: 3.7 },
    { name: "Other services", share: 20.2 }
  ],
  inflation: { // CPI, December year-on-year %, BPS
    label: "Consumer price inflation, December yoy (%)",
    source: "BPS — Statistics Indonesia",
    values: [3.35, 3.02, 3.61, 3.13, 2.72, 1.68, 1.87, 5.51, 2.61, 1.57]
  },
  foodPrices2024: [ // % change, Dec 2024 yoy, BPS (selected groups)
    { name: "Food, beverages & tobacco", change: 1.90 },
    { name: "Housing, water & energy", change: 0.37 },
    { name: "Transport", change: -0.01 },
    { name: "Health", change: 1.75 },
    { name: "Education", change: 1.60 },
    { name: "Clothing & footwear", change: 1.17 },
    { name: "Restaurants & hotels", change: 2.08 },
    { name: "Personal care & other services", change: 5.54 }
  ],
  unemployment: { // % of labour force, August, BPS
    label: "Unemployment rate, August (%)",
    source: "BPS — Statistics Indonesia (Sakernas)",
    values: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91]
  },
  labourBySector2024: [ // % of employed, BPS Aug 2024
    { name: "Agriculture, forestry & fishing", share: 28.2 },
    { name: "Wholesale & retail trade", share: 18.9 },
    { name: "Manufacturing", share: 13.6 },
    { name: "Construction", share: 6.2 },
    { name: "Transport & storage", share: 5.1 },
    { name: "Accommodation & food services", share: 6.7 },
    { name: "Education", share: 5.4 },
    { name: "Other services", share: 15.9 }
  ],
  labourByAge2024: [ // unemployment % by age group, BPS Aug 2024 (approx)
    { name: "15–19", rate: 19.4 },
    { name: "20–24", rate: 17.3 },
    { name: "25–29", rate: 7.7 },
    { name: "30–34", rate: 4.7 },
    { name: "35–39", rate: 3.4 },
    { name: "40–44", rate: 2.9 },
    { name: "45–49", rate: 2.4 },
    { name: "50–54", rate: 2.1 },
    { name: "55–59", rate: 1.8 },
    { name: "60+", rate: 1.4 }
  ],
  lifeExpectancy: { // years, BPS
    label: "Life expectancy at birth (years)",
    source: "BPS — Statistics Indonesia",
    values: [70.6, 70.9, 71.1, 71.2, 71.3, 71.5, 71.6, 71.9, 73.6, 74.1]
  },
  health2024: [
    { k: "Life expectancy at birth", v: "74.1 years", s: "BPS, 2024" },
    { k: "Infant mortality", v: "~17 per 1,000 live births", s: "World Bank, 2023" },
    { k: "Under-5 mortality", v: "~20 per 1,000 live births", s: "World Bank, 2023" },
    { k: "Stunting, under-5s", v: "21.5%", s: "SSGI (Ministry of Health), 2023" },
    { k: "Maternal mortality", v: "~173 per 100,000 births", s: "World Bank, 2020" },
    { k: "Physicians", v: "~0.6 per 1,000 people", s: "World Bank, 2023" },
    { k: "Hospital beds", v: "~1.2 per 1,000 people", s: "World Bank, 2021" },
    { k: "Health spending", v: "~3.5% of GDP", s: "WHO / World Bank, 2022" },
    { k: "Universal health cover (JKN)", v: "98% of population", s: "BPJS Kesehatan, 2024" },
    { k: "Immunisation, DPT3", v: "85%", s: "WHO/UNICEF, 2023" }
  ],
  education2024: [
    { k: "Mean years of schooling (age 25+)", v: "9.0 years", s: "BPS, 2024" },
    { k: "Expected years of schooling", v: "13.7 years", s: "BPS, 2024" },
    { k: "Adult literacy (age 15+)", v: "96.0%", s: "UNESCO, 2020" },
    { k: "Youth literacy (age 15–24)", v: "99.8%", s: "UNESCO, 2020" },
    { k: "Net enrolment, primary", v: "97.9%", s: "BPS, 2023" },
    { k: "Net enrolment, junior secondary", v: "80.6%", s: "BPS, 2023" },
    { k: "Net enrolment, senior secondary", v: "62.7%", s: "BPS, 2023" },
    { k: "Gross enrolment, tertiary", v: "~36%", s: "UNESCO, 2023" },
    { k: "Education spending", v: "~3.4% of GDP", s: "World Bank, 2022" },
    { k: "Teachers, primary schools", v: "~1.7 million", s: "Ministry of Education, 2023" }
  ],
  schooling: { // mean years of schooling, BPS
    label: "Mean years of schooling (years)",
    source: "BPS — Statistics Indonesia",
    values: [8.3, 8.5, 8.6, 8.7, 8.8, 8.9, 8.9, 9.0, 9.0, 9.0]
  },
  poverty: { // % of population, March, BPS
    label: "Poverty rate, March (%)",
    source: "BPS — Statistics Indonesia",
    values: [11.22, 10.86, 10.64, 9.82, 9.41, 9.78, 10.14, 9.54, 9.36, 9.03]
  },
  trade: { // US$ billion, BPS
    exports: [150.4, 144.4, 168.8, 180.0, 167.7, 163.2, 231.6, 291.9, 258.8, 264.7],
    imports: [142.7, 135.7, 156.9, 188.7, 171.3, 141.6, 196.2, 237.4, 221.9, 233.7],
    label: "Merchandise trade (US$ billion)",
    source: "BPS — Statistics Indonesia"
  },
  tradePartners2024: [ // exports, US$ bn, BPS 2024 (approx)
    { name: "China", value: 62.4 },
    { name: "United States", value: 26.4 },
    { name: "Japan", value: 17.0 },
    { name: "India", value: 16.1 },
    { name: "Malaysia", value: 9.7 },
    { name: "Singapore", value: 9.1 },
    { name: "South Korea", value: 8.2 },
    { name: "Philippines", value: 7.6 }
  ],
  topExports2024: [
    { name: "Coal & solid fuels", value: 43.9 },
    { name: "Palm oil & derivatives", value: 26.5 },
    { name: "Iron & steel", value: 25.5 },
    { name: "Electrical machinery", value: 14.2 },
    { name: "Vehicles & parts", value: 11.2 },
    { name: "Rubber & articles", value: 6.5 }
  ],
  provinces: [ // population, millions, BPS 2024 mid-year estimates (rounded)
    { name: "West Java", pop: 50.35, gdpShare: 14.3, density: 1427 },
    { name: "East Java", pop: 42.01, gdpShare: 14.4, density: 878 },
    { name: "Central Java", pop: 38.36, gdpShare: 8.2, density: 1109 },
    { name: "North Sumatra", pop: 15.72, gdpShare: 5.0, density: 216 },
    { name: "Banten", pop: 12.61, gdpShare: 3.6, density: 1335 },
    { name: "Jakarta", pop: 10.68, gdpShare: 16.9, density: 16113 },
    { name: "South Sulawesi", pop: 9.40, gdpShare: 3.2, density: 207 },
    { name: "Lampung", pop: 9.43, gdpShare: 2.3, density: 272 },
    { name: "South Sumatra", pop: 9.01, gdpShare: 3.1, density: 99 },
    { name: "Riau", pop: 6.86, gdpShare: 4.4, density: 79 },
    { name: "West Kalimantan", pop: 5.80, gdpShare: 1.6, density: 39 },
    { name: "West Sumatra", pop: 5.78, gdpShare: 1.7, density: 138 },
    { name: "East Nusa Tenggara", pop: 5.66, gdpShare: 0.8, density: 117 },
    { name: "West Nusa Tenggara", pop: 5.60, gdpShare: 0.9, density: 284 },
    { name: "Aceh", pop: 5.56, gdpShare: 1.1, density: 96 },
    { name: "South Kalimantan", pop: 4.31, gdpShare: 1.4, density: 111 },
    { name: "Bali", pop: 4.41, gdpShare: 1.6, density: 765 },
    { name: "East Kalimantan", pop: 4.03, gdpShare: 5.7, density: 31 },
    { name: "Jambi", pop: 3.68, gdpShare: 1.4, density: 75 },
    { name: "Central Sulawesi", pop: 3.12, gdpShare: 1.8, density: 51 },
    { name: "Southeast Sulawesi", pop: 2.83, gdpShare: 0.9, density: 74 },
    { name: "Central Kalimantan", pop: 2.76, gdpShare: 0.9, density: 18 },
    { name: "North Sulawesi", pop: 2.72, gdpShare: 0.9, density: 196 },
    { name: "Riau Islands", pop: 2.18, gdpShare: 1.4, density: 266 },
    { name: "Bengkulu", pop: 2.11, gdpShare: 0.5, density: 106 },
    { name: "Maluku", pop: 2.00, gdpShare: 0.3, density: 43 },
    { name: "West Sulawesi", pop: 1.61, gdpShare: 0.3, density: 97 },
    { name: "Bangka Belitung Islands", pop: 1.53, gdpShare: 0.4, density: 93 },
    { name: "Central Papua", pop: 1.44, gdpShare: 0.8, density: 23 },
    { name: "North Maluku", pop: 1.42, gdpShare: 0.3, density: 44 },
    { name: "Papua", pop: 1.21, gdpShare: 1.6, density: 38 },
    { name: "Gorontalo", pop: 1.24, gdpShare: 0.3, density: 102 },
    { name: "Papua Highlands", pop: 1.47, gdpShare: 0.4, density: 27 },
    { name: "Yogyakarta", pop: 3.77, gdpShare: 0.9, density: 1212 },
    { name: "South Papua", pop: 0.55, gdpShare: 0.3, density: 4 },
    { name: "West Papua", pop: 0.57, gdpShare: 0.4, density: 9 },
    { name: "Southwest Papua", pop: 0.61, gdpShare: 0.3, density: 15 },
    { name: "North Kalimantan", pop: 0.73, gdpShare: 0.6, density: 10 }
  ],
  islands2024: [ // % of national GDP, BPS 2024
    { name: "Java", share: 56.8 },
    { name: "Sumatra", share: 22.0 },
    { name: "Kalimantan", share: 8.2 },
    { name: "Sulawesi", share: 7.3 },
    { name: "Bali & Nusa Tenggara", share: 3.0 },
    { name: "Maluku & Papua", share: 2.7 }
  ],
  demography2024: [
    { k: "Median age", v: "~30 years", s: "BPS, 2024" },
    { k: "Urban population", v: "58.6%", s: "BPS, 2023" },
    { k: "Children (0–14)", v: "24.3%", s: "BPS, 2024" },
    { k: "Working age (15–64)", v: "68.2%", s: "BPS, 2024" },
    { k: "Older people (65+)", v: "7.5%", s: "BPS, 2024" },
    { k: "Fertility rate", v: "2.1 births per woman", s: "BPS, 2023" },
    { k: "Sex ratio", v: "102 males per 100 females", s: "BPS, 2024" },
    { k: "Households", v: "~75 million", s: "BPS, 2024" },
    { k: "Largest city (Jakarta metro)", v: "~11 million", s: "BPS, 2024" },
    { k: "Ethnic groups", v: "1,300+ recorded", s: "BPS Census, 2010" }
  ]
};
