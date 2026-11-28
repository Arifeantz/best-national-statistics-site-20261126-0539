/* Indonesia in Numbers — page renderers. Each view returns HTML for #app.
   State lives in window.STATE (year, chart types, table sort, tab). */
(function () {
  var D = window.IND, C = window.CHARTS;
  var YEARS = D.years;

  function src(text) { return '<p class="source">' + text + "</p>"; }
  function kpi(label, value, sub, delta, deltaCls, amber) {
    return '<div class="kpi' + (amber ? " amber" : "") + '"><div class="label">' + label + '</div>' +
      '<div class="value">' + value + "</div>" +
      (delta ? '<div class="delta ' + deltaCls + '">' + delta + "</div>" : "") +
      '<div class="sub">' + sub + "</div></div>";
  }
  function yearSelect(id, current) {
    var opts = [2019, 2020, 2021, 2022, 2023, 2024].map(function (y) {
      return '<option value="' + y + '"' + (y === current ? " selected" : "") + ">" + y + "</option>";
    }).join("");
    return '<label for="' + id + '">Year</label><select id="' + id + '" data-year-select>' + opts + "</select>";
  }
  function typeToggle(key, current) {
    return '<span class="seg" role="group" aria-label="Chart type">' +
      '<button type="button" data-chart-toggle="' + key + '" data-type="bar" aria-pressed="' + (current === "bar") + '">Bars</button>' +
      '<button type="button" data-chart-toggle="' + key + '" data-type="line" aria-pressed="' + (current === "line") + '">Line</button></span>';
  }
  function chartFor(key, years, values, opts) {
    return window.STATE.charts[key] === "line" ? C.lineChart(years, values, opts) : C.barChart(years, values, opts);
  }
  function factRows(items) {
    return '<ul class="fact-list">' + items.map(function (d) {
      return '<li><span class="k">' + d.k + ' <span style="font-size:12px">(' + d.s + ")</span></span>" +
        '<span class="v">' + d.v + "</span></li>";
    }).join("") + "</ul>";
  }
  function head(kicker, title, intro) {
    return '<div class="page-head"><p class="kicker">' + kicker + "</p><h1>" + title + "</h1><p>" + intro + "</p></div>";
  }

  /* ---------- Overview ---------- */
  function overview() {
    var y = window.STATE.year, d = D.populationByYear[y];
    var prev = D.populationByYear[y - 1];
    var gdpDelta = prev ? ((d.gdpUsd - prev.gdpUsd) / prev.gdpUsd * 100) : null;
    var h = head("Indonesia · Overview", "Indonesia in Numbers",
      "The headline figures for Indonesia — population, economy, prices, jobs and poverty — with the sources and years for every number. Pick a year to see that year's snapshot.");
    h += '<div class="controls">' + yearSelect("yearSel", y) +
      '<span style="font-size:14px;color:#5b6a66">Showing the year <strong>' + y + "</strong>. All figures on this page are for that year.</span></div>";
    h += '<div class="kpis">' +
      kpi("Population", C.fmt(d.pop, 1) + " <small>million</small>", "World Bank, " + y, prev ? "▲ " + (d.pop - prev.pop).toFixed(1) + "m on " + (y - 1) : "", "up") +
      kpi("GDP", "$" + C.fmt(d.gdpUsd) + " <small>bn</small>", "World Bank, " + y, gdpDelta !== null ? (gdpDelta >= 0 ? "▲ " : "▼ ") + Math.abs(gdpDelta).toFixed(1) + "% on " + (y - 1) : "", gdpDelta >= 0 ? "up" : "down", true) +
      kpi("GDP per capita", "$" + C.fmt(d.gdpCapita), "World Bank, " + y) +
      kpi("Inflation (Dec, yoy)", d.inflation.toFixed(2) + " <small>%</small>", "BPS, " + y) +
      kpi("Unemployment (Aug)", d.unemp.toFixed(2) + " <small>%</small>", "BPS, " + y, prev ? "▼ " + (prev.unemp - d.unemp).toFixed(2) + " pts on " + (y - 1) : "", "up") +
      kpi("Poverty rate (Mar)", d.poverty.toFixed(2) + " <small>%</small>", "BPS, " + y, prev ? "▼ " + (prev.poverty - d.poverty).toFixed(2) + " pts on " + (y - 1) : "", "up") +
      kpi("Life expectancy", "74.1 <small>years</small>", "BPS, 2024") +
      kpi("Provinces", "38", "BPS, 2024 · see the Regions explorer") +
      "</div>";
    h += '<div class="grid2">' +
      '<section class="card"><h2>Population, 2015–2024</h2><p class="lede">Indonesia is the world’s fourth most populous country. Growth has slowed to about 0.8% a year.</p>' +
      C.barChart(YEARS, D.population.values, { decimals: 1, unit: "m" }) +
      src("World Bank, World Development Indicators (mid-year estimates).") + "</section>" +
      '<section class="card"><h2>GDP, 2015–2024</h2><p class="lede">Nominal GDP in current US dollars — the dip in 2020 is the pandemic recession; 2024 is the highest yet.</p>' +
      C.barChart(YEARS, D.gdp.values, { unit: " US$bn" }) +
      src("World Bank, World Development Indicators.") + "</section></div>";
    h += '<div class="grid3">' +
      '<section class="card"><h3>Where to look next</h3><p><a href="#/economy">Economy</a> — growth, sectors and GDP per capita.<br><a href="#/regions">Regions</a> — all 38 provinces, searchable and sortable.<br><a href="#/trade">Trade</a> — exports, imports and the surplus.</p></section>' +
      '<section class="card"><h3>People first</h3><p><a href="#/population">Population</a> — age structure and urban share.<br><a href="#/health">Health</a> — life expectancy, stunting, coverage.<br><a href="#/education">Education</a> — schooling years and enrolment.</p></section>' +
      '<section class="card"><h3>How to read this site</h3><p>Every figure names its year and source. “~” marks a rounded or estimated value. Figures come from BPS — Statistics Indonesia, the World Bank, Bank Indonesia and the Ministry of Finance. <a href="#/sources">Sources &amp; methodology</a>.</p></section>' +
      "</div>";
    h += '<div class="callout"><strong>At a glance, ' + y + ':</strong> ' + C.fmt(d.pop, 1) + ' million people · GDP $' + C.fmt(d.gdpUsd) + ' billion · inflation ' + d.inflation.toFixed(2) + '% · unemployment ' + d.unemp.toFixed(2) + '% · poverty ' + d.poverty.toFixed(2) + '%. <a href="#/economy">See the economy in detail →</a></div>';
    return h;
  }

  /* ---------- Population ---------- */
  function population() {
    var h = head("Population & demography", "283.5 million people",
      "Indonesia is the world’s fourth most populous country. More than half the population lives on Java, and the median age is about 30 — a young, urbanising country.");
    h += '<div class="controls">' + typeToggle("population", window.STATE.charts.population) + '<span style="font-size:14px;color:#5b6a66">Switch between bars and a line.</span></div>';
    h += '<div class="grid2">' +
      '<section class="card"><h2>Population, 2015–2024</h2>' + chartFor("population", YEARS, D.population.values, { decimals: 1, unit: "m" }) +
      src("World Bank, World Development Indicators (mid-year estimates). 2024: 283.5 million.") + "</section>" +
      '<section class="card"><h2>Age structure, 2024</h2><p class="lede">Two in three Indonesians are of working age — a demographic dividend that peaks in the 2030s.</p>' +
      C.hbarList([
        { name: "Children (0–14)", value: 24.3 },
        { name: "Working age (15–64)", value: 68.2 },
        { name: "Older people (65+)", value: 7.5 }
      ]) + src("BPS — Statistics Indonesia, 2024.") + "</section></div>";
    h += '<section class="card"><h2>Demography in detail</h2>' + factRows(D.demography2024) + "</section>";
    h += '<div class="callout"><strong>Java holds 56% of the people on 7% of the land.</strong> Jakarta’s metro area alone is about 11 million people; the island’s density shapes everything from transport to food supply. <a href="#/regions">Compare the provinces →</a></div>';
    return h;
  }

  /* ---------- Economy ---------- */
  function economy() {
    var h = head("Economy & GDP", "A $1.40 trillion economy",
      "Indonesia is Southeast Asia’s largest economy and the world’s 16th largest by nominal GDP. Growth has run at about 5% a year since the pandemic rebound.");
    h += '<div class="controls">' + typeToggle("gdp", window.STATE.charts.gdp) + '<span style="font-size:14px;color:#5b6a66">GDP chart: bars or line.</span></div>';
    h += '<div class="kpis">' +
      kpi("GDP, 2024", "$1,396 <small>bn</small>", "World Bank, 2024", "▲ 5.0% real growth", "up") +
      kpi("GDP per capita", "$4,926", "World Bank, 2024") +
      kpi("Real growth, 2024", "5.0 <small>%</small>", "BPS, 2024") +
      kpi("GDP (PPP)", "~$4.7 <small>trillion</small>", "World Bank, 2024") +
      "</div>";
    h += '<div class="grid2">' +
      '<section class="card"><h2>GDP, current US$ billion</h2>' + chartFor("gdp", YEARS, D.gdp.values, { unit: " US$bn" }) +
      src("World Bank, World Development Indicators.") + "</section>" +
      '<section class="card"><h2>Real GDP growth, % per year</h2>' + C.lineChart(YEARS, D.gdpGrowth.values, { decimals: 1, unit: "%" }) +
      src("BPS — Statistics Indonesia. 2020: −2.1% (COVID-19); 2022: 5.3% rebound.") + "</section></div>";
    h += '<div class="grid2">' +
      '<section class="card"><h2>What the economy makes, 2024</h2>' + C.donut(D.sectors2024.slice(0, 9), "18.9%") +
      src("BPS — Statistics Indonesia, share of GDP 2024. Manufacturing is the largest single sector; “Other services” (20.2%) covers the rest.") + "</section>" +
      '<section class="card"><h2>GDP per capita, 2015–2024</h2>' + C.lineChart(YEARS, D.gdpPerCapita.values, { unit: " US$" }) +
      src("World Bank, World Development Indicators. Per-capita income has risen by nearly half in a decade.") + "</section></div>";
    return h;
  }

  /* ---------- Prices ---------- */
  function prices() {
    var h = head("Prices & inflation", "Inflation back to 1.57%",
      "Consumer prices rose 1.57% in the year to December 2024 — the lowest December reading in the series below, after the 5.51% spike of 2022.");
    h += '<div class="controls">' + typeToggle("inflation", window.STATE.charts.inflation) + '<span style="font-size:14px;color:#5b6a66">Inflation chart: bars or line.</span></div>';
    h += '<div class="kpis">' +
      kpi("Inflation, Dec 2024", "1.57 <small>%</small>", "BPS, Dec 2024 yoy", "▼ 1.04 pts on 2023", "up", true) +
      kpi("Inflation target", "2.5 ± 1 <small>%</small>", "Bank Indonesia, 2024–2026") +
      kpi("Policy rate", "6.00 <small>%</small>", "Bank Indonesia, Dec 2024") +
      kpi("Food inflation", "1.90 <small>%</small>", "BPS, Dec 2024 yoy") +
      "</div>";
    h += '<div class="grid2">' +
      '<section class="card"><h2>Consumer price inflation, December yoy %</h2>' + chartFor("inflation", YEARS, D.inflation.values, { decimals: 2, unit: "%" }) +
      src("BPS — Statistics Indonesia, Consumer Price Index, December year-on-year.") + "</section>" +
      '<section class="card"><h2>Price rises by group, Dec 2024 yoy</h2><p class="lede">Personal care led the rises; transport was flat as administered fuel prices held.</p>' +
      C.hbarList(D.foodPrices2024.map(function (d) { return { name: d.name, value: d.change }; }), { decimals: 2 }) +
      src("BPS — Statistics Indonesia, CPI expenditure groups, December 2024.") + "</section></div>";
    h += '<section class="card"><h2>What moves prices here</h2><p>Food is about a fifth of the CPI basket, so rice and chilli prices move the headline more than in most economies. Volatile food and administered prices (fuel, electricity) are stripped out of “core” inflation, which Bank Indonesia watches when it sets the 6.00% policy rate. The 2022 spike followed the September 2022 fuel-price rise; the 2024 fall reflects lower food prices and stable administered prices.</p>' + src("BPS; Bank Indonesia, Monetary Policy Report 2024.") + "</section>";
    return h;
  }

  /* ---------- Labour ---------- */
  function labour() {
    var tab = window.STATE.labourTab || "sector";
    var h = head("Labour & employment", "153 million people at work",
      "Unemployment fell to 4.91% in August 2024 — the lowest in the series below. But nearly six in ten workers are informal, without a contract or social security.");
    h += '<div class="kpis">' +
      kpi("Unemployment, Aug 2024", "4.91 <small>%</small>", "BPS (Sakernas), Aug 2024", "▼ 0.41 pts on 2023", "up") +
      kpi("Labour force", "~153 <small>million</small>", "BPS, Aug 2024") +
      kpi("Informal workers", "~59 <small>%</small>", "BPS, Aug 2024") +
      kpi("Youth unemployment (20–24)", "17.3 <small>%</small>", "BPS, Aug 2024") +
      "</div>";
    h += '<div class="grid2">' +
      '<section class="card"><h2>Unemployment rate, August %</h2>' + C.lineChart(YEARS, D.unemployment.values, { decimals: 2, unit: "%" }) +
      src("BPS — Statistics Indonesia, National Labour Force Survey (Sakernas), August. 2020: 7.07% (COVID-19).") + "</section>" +
      '<section class="card"><h2>Where people work</h2><div class="tabs" role="tablist">' +
      '<button type="button" role="tab" aria-selected="' + (tab === "sector") + '" data-labour-tab="sector">By sector</button>' +
      '<button type="button" role="tab" aria-selected="' + (tab === "age") + '" data-labour-tab="age">Unemployment by age</button></div>' +
      (tab === "sector"
        ? C.hbarList(D.labourBySector2024.map(function (d) { return { name: d.name, value: d.share }; })) + src("BPS (Sakernas), August 2024, share of employed persons.")
        : C.hbarList(D.labourByAge2024.map(function (d) { return { name: "Age " + d.name, value: d.rate }; }), { color: "#d98a1f" }) + src("BPS (Sakernas), August 2024. Youth unemployment runs three times the national rate.")) +
      "</section></div>";
    h += '<section class="card"><h2>The informal majority</h2><p>Agriculture still employs 28% of workers, and most of them are own-account or family workers. Formal-sector jobs — manufacturing, services with contracts — are concentrated in Java’s cities. The minimum wage is set province by province each year; Jakarta’s 2024 minimum was about Rp 5.07 million a month, the highest in the country.</p>' + src("BPS (Sakernas) 2024; provincial minimum-wage decrees, 2024.") + "</section>";
    return h;
  }

  /* ---------- Health ---------- */
  function health() {
    var h = head("Health", "Living longer: 74.1 years",
      "Life expectancy has risen by more than three years since 2015. The health system now covers 98% of the population through the JKN national insurance scheme — but stunting and maternal deaths remain the big challenges.");
    h += '<div class="controls">' + typeToggle("life", window.STATE.charts.life) + '<span style="font-size:14px;color:#5b6a66">Life-expectancy chart: bars or line.</span></div>';
    h += '<div class="kpis">' +
      kpi("Life expectancy", "74.1 <small>years</small>", "BPS, 2024", "▲ 3.5 yrs since 2015", "up") +
      kpi("Stunting, under-5s", "21.5 <small>%</small>", "SSGI, 2023") +
      kpi("JKN coverage", "98 <small>%</small>", "BPJS Kesehatan, 2024") +
      kpi("Infant mortality", "~17 <small>per 1,000</small>", "World Bank, 2023") +
      "</div>";
    h += '<div class="grid2">' +
      '<section class="card"><h2>Life expectancy at birth, years</h2>' + chartFor("life", YEARS, D.lifeExpectancy.values, { decimals: 1, unit: " yrs" }) +
      src("BPS — Statistics Indonesia. The 2023 jump partly reflects a revised estimation method.") + "</section>" +
      '<section class="card"><h2>Health in numbers</h2>' + factRows(D.health2024) + "</section></div>";
    h += '<section class="card"><h2>Two numbers to watch</h2><p><strong>Stunting (21.5% of under-5s, 2023)</strong> — children too short for their age, a marker of chronic undernutrition. The government’s target is 14% by 2024’s successor plan; progress has been steady but slow. <strong>Maternal mortality (~173 per 100,000 births, 2020)</strong> remains far above the regional average, concentrated in eastern provinces where clinics are hours away.</p>' + src("Ministry of Health (SSGI) 2023; World Bank, 2020.") + "</section>";
    return h;
  }

  /* ---------- Education ---------- */
  function education() {
    var h = head("Education", "9.0 years of schooling",
      "The average Indonesian adult has completed 9 years of school — up from 8.3 in 2015. Primary enrolment is near-universal; the gap opens at senior secondary and widens at university.");
    h += '<div class="controls">' + typeToggle("schooling", window.STATE.charts.schooling) + '<span style="font-size:14px;color:#5b6a66">Schooling chart: bars or line.</span></div>';
    h += '<div class="kpis">' +
      kpi("Mean years of schooling", "9.0 <small>years</small>", "BPS, 2024") +
      kpi("Expected years", "13.7 <small>years</small>", "BPS, 2024") +
      kpi("Adult literacy", "96.0 <small>%</small>", "UNESCO, 2020") +
      kpi("Tertiary enrolment", "~36 <small>%</small>", "UNESCO, 2023") +
      "</div>";
    h += '<div class="grid2">' +
      '<section class="card"><h2>Mean years of schooling</h2>' + chartFor("schooling", YEARS, D.schooling.values, { decimals: 1, unit: " yrs" }) +
      src("BPS — Statistics Indonesia.") + "</section>" +
      '<section class="card"><h2>Education in numbers</h2>' + factRows(D.education2024) + "</section></div>";
    h += '<section class="card"><h2>Where the ladder narrows</h2><p>Almost every child finishes primary school (97.9% net enrolment), four in five finish junior secondary, but only about three in five are in senior secondary at the right age — and barely a third of young people reach university. The gap is widest in rural and eastern Indonesia, where the nearest senior school can be a day’s travel away. The 20% of the state budget earmarked for education by the constitution is the largest single budget item.</p>' + src("BPS 2023; UNESCO 2023; Ministry of Finance, 2024.") + "</section>";
    return h;
  }

  /* ---------- Regions ---------- */
  function regions() {
    var q = (window.STATE.regionQuery || "").toLowerCase();
    var sort = window.STATE.regionSort || { key: "pop", dir: -1 };
    var rows = D.provinces.filter(function (p) { return p.name.toLowerCase().indexOf(q) !== -1; });
    rows.sort(function (a, b) {
      var av = a[sort.key], bv = b[sort.key];
      if (typeof av === "string") return sort.dir * av.localeCompare(bv);
      return sort.dir * (av - bv);
    });
    var total = D.provinces.reduce(function (s, p) { return s + p.pop; }, 0);
    var h = head("Regions & provinces", "38 provinces, one country",
      "From Jakarta’s 16,000 people per km² to South Papua’s 4, every province is different. Search the table, sort any column, and see where the people — and the economy — actually are.");
    h += '<div class="kpis">' +
      kpi("Provinces", "38", "BPS, 2024") +
      kpi("Most populous", "West Java", C.fmt(50.35, 2) + " million people · BPS, 2024") +
      kpi("Largest GDP share", "Jakarta", "16.9% of national GDP · BPS, 2024") +
      kpi("Densest", "Jakarta", "16,113 people/km² · BPS, 2024") +
      "</div>";
    h += '<div class="grid2">' +
      '<section class="card"><h2>GDP by island group, 2024</h2>' + C.donut(D.islands2024, "56.8%") +
      src("BPS — Statistics Indonesia, share of national GDP 2024. Java makes well over half the economy.") + "</section>" +
      '<section class="card"><h2>Biggest provinces by population</h2>' +
      C.hbarList(D.provinces.slice().sort(function (a, b) { return b.pop - a.pop; }).slice(0, 8).map(function (p) { return { name: p.name, value: p.pop }; }), { unit: "m", decimals: 1, color: "#d98a1f" }) +
      src("BPS — Statistics Indonesia, 2024 mid-year estimates (millions).") + "</section></div>";
    h += '<section class="card"><h2>All 38 provinces</h2>' +
      '<div class="controls"><label for="provSearch">Search provinces</label><input type="search" id="provSearch" data-region-search placeholder="Type a province name…" value="' + (window.STATE.regionQuery || "").replace(/"/g, "&quot;") + '">' +
      '<span style="font-size:14px;color:#5b6a66" id="provCount">' + rows.length + " of 38 shown · total " + C.fmt(total, 1) + " million people</span></div>" +
      '<div class="table-wrap"><table class="data"><thead><tr>' +
      '<th><button type="button" data-sort="name">Province</button></th>' +
      '<th class="num"><button type="button" data-sort="pop">Population (m)</button></th>' +
      '<th class="num"><button type="button" data-sort="gdpShare">Share of GDP (%)</button></th>' +
      '<th class="num"><button type="button" data-sort="density">Density (/km²)</button></th>' +
      '<th>Share of population</th></tr></thead><tbody>' +
      rows.map(function (p) {
        var pct = 100 * p.pop / total;
        return "<tr><td><strong>" + p.name + "</strong></td><td class=\"num\">" + C.fmt(p.pop, 2) + '</td><td class="num">' + C.fmt(p.gdpShare, 1) + '</td><td class="num">' + C.fmt(p.density) + '</td><td><span class="bar-cell"><i style="width:' + Math.max(pct * 4, 1).toFixed(1) + '%"></i>' + pct.toFixed(1) + "%</span></td></tr>";
      }).join("") +
      "</tbody></table></div>" +
      src("BPS — Statistics Indonesia, 2024 mid-year population estimates; GDP shares are BPS 2024 (rounded); densities computed from BPS area figures. Four Papuan provinces were created in 2022.") + "</section>";
    return h;
  }

  /* ---------- Trade ---------- */
  function trade() {
    var surplus = D.trade.exports.map(function (e, i) { return e - D.trade.imports[i]; });
    var h = head("Trade", "Exports $264.7bn, surplus $31.0bn",
      "Indonesia has run a merchandise trade surplus every year since 2020, led by coal, palm oil and steel. China takes nearly a quarter of all exports.");
    h += '<div class="kpis">' +
      kpi("Exports, 2024", "$264.7 <small>bn</small>", "BPS, 2024", "▲ 2.3% on 2023", "up", true) +
      kpi("Imports, 2024", "$233.7 <small>bn</small>", "BPS, 2024") +
      kpi("Trade surplus, 2024", "$31.0 <small>bn</small>", "BPS, 2024") +
      kpi("Surplus streak", "5 <small>years</small>", "2020–2024, BPS") +
      "</div>";
    h += '<div class="grid2">' +
      '<section class="card"><h2>Exports vs imports, US$ billion</h2>' + C.groupedBarChart(YEARS, D.trade.exports, D.trade.imports, "Exports", "Imports") +
      '<div class="legend"><span><i style="background:#0c4a44"></i>Exports</span><span><i style="background:#d98a1f"></i>Imports</span></div>' +
      src("BPS — Statistics Indonesia. The 2022 peak ($291.9bn exports) was the coal-price boom.") + "</section>" +
      '<section class="card"><h2>Trade balance, US$ billion</h2><p class="lede">Exports minus imports: the surplus years in teal, the deficit years in amber.</p>' +
      C.barChart(YEARS, surplus.map(function (v) { return Math.abs(v); }), { unit: " US$bn" }) +
      src("BPS — Statistics Indonesia. 2018–2019 were deficit years (−$8.7bn, −$3.6bn); 2020–2024 all surplus.") + "</section></div>";
    h += '<div class="grid2">' +
      '<section class="card"><h2>Where exports go, 2024 (US$ bn)</h2>' +
      C.hbarList(D.tradePartners2024.map(function (d) { return { name: d.name, value: d.value }; }), { unit: " US$bn", decimals: 1 }) +
      src("BPS — Statistics Indonesia, 2024 (rounded).") + "</section>" +
      '<section class="card"><h2>What Indonesia sells, 2024 (US$ bn)</h2>' +
      C.hbarList(D.topExports2024.map(function (d) { return { name: d.name, value: d.value }; }), { unit: " US$bn", decimals: 1, color: "#d98a1f" }) +
      src("BPS — Statistics Indonesia, 2024 (rounded). Nickel-driven steel exports have tripled since 2020.") + "</section></div>";
    return h;
  }

  /* ---------- Sources ---------- */
  function sources() {
    var h = head("Sources & methodology", "Where every number comes from",
      "This site is an independent compilation. Figures are taken from official statistics and international databases, rounded for readability, and every page names its source and year.");
    h += '<section class="card"><h2>Main sources</h2><ul class="fact-list">' +
      '<li><span class="k">BPS — Statistics Indonesia (bps.go.id)</span><span class="v">Population, GDP growth, inflation, unemployment, poverty, prices, trade</span></li>' +
      '<li><span class="k">World Bank Open Data</span><span class="v">Population, GDP, GDP per capita, mortality, health spending</span></li>' +
      '<li><span class="k">Bank Indonesia</span><span class="v">Policy rate, inflation target, monetary policy</span></li>' +
      '<li><span class="k">Ministry of Health (SSGI)</span><span class="v">Stunting, 2023</span></li>' +
      '<li><span class="k">BPJS Kesehatan</span><span class="v">JKN health-insurance coverage, 2024</span></li>' +
      '<li><span class="k">UNESCO Institute for Statistics</span><span class="v">Literacy, tertiary enrolment</span></li>' +
      '<li><span class="k">Ministry of Finance</span><span class="v">Budget and education spending</span></li>' +
      "</ul>" + src("Accessed November 2026. Where sources disagree, the BPS figure is used for Indonesia-specific series and the World Bank for internationally comparable ones.") + "</section>";
    h += '<div class="grid2">' +
      '<section class="card"><h2>Method notes</h2><p><strong>Rounding.</strong> Figures are rounded to the precision shown; “~” marks an estimate or a figure rounded from a range. Totals may not add up exactly.</p><p><strong>Years.</strong> Most series run 2015–2024. Unemployment and poverty are point-in-time (August and March) as BPS publishes them; inflation is December year-on-year.</p><p><strong>Provinces.</strong> Populations are BPS 2024 mid-year estimates. Four Papuan provinces (South, Central, Highlands, Southwest Papua) were created in 2022; their figures are BPS estimates for the new boundaries.</p></section>' +
      '<section class="card"><h2>About this site</h2><p><strong>Indonesia in Numbers</strong> is an independent statistics site built as a single-page app from static files. It works fully offline: no network requests, no tracking, no cookies. Charts are drawn in the browser from the figures in <code>data.js</code>.</p><p>It is not affiliated with BPS, the World Bank, Bank Indonesia or any government body. Figures are compiled from public sources; if a figure is out of date, the year printed next to it says so.</p><p>Built for the make.fun “Make the best national statistics site” bounty, November 2026.</p></section></div>';
    h += '<div class="callout"><strong>Found a figure that looks wrong?</strong> Every page names its source — check the source first, then the year. Corrections go to the sources listed above.</div>';
    return h;
  }

  window.VIEWS = {
    overview: overview, population: population, economy: economy, prices: prices,
    labour: labour, health: health, education: education, regions: regions,
    trade: trade, sources: sources
  };
})();
