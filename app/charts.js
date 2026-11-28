/* Indonesia in Numbers — small SVG chart helpers. No libraries, no network. */
(function () {
  var TEAL = "#0c4a44", TEAL2 = "#2a7a70", AMBER = "#d98a1f", GREY = "#c7d2ce";
  var W = 640, H = 300, PAD = { l: 56, r: 14, t: 14, b: 34 };

  function fmt(n, dp) {
    if (dp === undefined) dp = 0;
    return Number(n).toLocaleString("en-GB", { minimumFractionDigits: dp, maximumFractionDigits: dp });
  }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  function axisLabels(svg, xs, ys) {
    var i, out = "";
    for (i = 0; i < xs.length; i++) out += '<text x="' + xs[i] + '" y="' + (H - 10) + '" font-size="11" fill="#5b6a66" text-anchor="middle">' + esc(ys[i]) + "</text>";
    return out;
  }
  function yTicks(max, step) {
    var out = "", v;
    for (v = 0; v <= max + 0.0001; v += step) {
      var y = PAD.t + (H - PAD.t - PAD.b) * (1 - v / max);
      out += '<line x1="' + PAD.l + '" y1="' + y + '" x2="' + (W - PAD.r) + '" y2="' + y + '" stroke="#e3e9e6" stroke-width="1"/>';
      out += '<text x="' + (PAD.l - 8) + '" y="' + (y + 4) + '" font-size="11" fill="#5b6a66" text-anchor="end">' + fmt(v) + "</text>";
    }
    return out;
  }
  function niceStep(max) {
    var raw = max / 4, pow = Math.pow(10, Math.floor(Math.log10(raw)));
    var n = raw / pow;
    var step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
    return step * pow;
  }

  /* Bar chart: years -> values. opts: {color, unit, decimals} */
  function barChart(years, values, opts) {
    opts = opts || {};
    var max = Math.max.apply(null, values.concat([0]));
    var step = niceStep(max), top = Math.ceil(max / step) * step;
    var plotW = W - PAD.l - PAD.r, plotH = H - PAD.t - PAD.b;
    var bw = plotW / values.length;
    var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Bar chart">';
    s += yTicks(top, step);
    var i, x, h, y;
    for (i = 0; i < values.length; i++) {
      x = PAD.l + i * bw + bw * 0.16;
      h = plotH * values[i] / top;
      y = PAD.t + plotH - h;
      s += '<rect x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (bw * 0.68).toFixed(1) + '" height="' + Math.max(h, 1).toFixed(1) + '" rx="3" fill="' + (i === values.length - 1 ? AMBER : (opts.color || TEAL)) + '"><title>' + years[i] + ": " + fmt(values[i], opts.decimals || 0) + (opts.unit || "") + "</title></rect>";
    }
    var xs = [], ys = [];
    for (i = 0; i < years.length; i++) { xs.push(PAD.l + i * bw + bw / 2); ys.push(years[i]); }
    s += axisLabels(s, xs, ys);
    return s + "</svg>";
  }

  /* Line chart with dots and area fill. */
  function lineChart(years, values, opts) {
    opts = opts || {};
    var min = Math.min.apply(null, values.concat([0])), max = Math.max.apply(null, values);
    var pad = (max - min) * 0.12 || 1;
    var lo = min - pad, hi = max + pad;
    var step = niceStep(hi - lo), top = Math.ceil(hi / step) * step;
    var bot = Math.floor(lo / step) * step;
    var plotW = W - PAD.l - PAD.r, plotH = H - PAD.t - PAD.b;
    function X(i) { return PAD.l + (i / (values.length - 1)) * plotW; }
    function Y(v) { return PAD.t + plotH * (1 - (v - bot) / (top - bot)); }
    var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Line chart">';
    var v;
    for (v = bot; v <= top + 0.0001; v += step) {
      s += '<line x1="' + PAD.l + '" y1="' + Y(v) + '" x2="' + (W - PAD.r) + '" y2="' + Y(v) + '" stroke="#e3e9e6"/>';
      s += '<text x="' + (PAD.l - 8) + '" y="' + (Y(v) + 4) + '" font-size="11" fill="#5b6a66" text-anchor="end">' + fmt(v) + "</text>";
    }
    var pts = values.map(function (val, i) { return X(i).toFixed(1) + "," + Y(val).toFixed(1); }).join(" ");
    s += '<polygon points="' + X(0).toFixed(1) + "," + Y(bot) + " " + pts + " " + X(values.length - 1).toFixed(1) + "," + Y(bot) + '" fill="' + TEAL2 + '" opacity="0.12"/>';
    s += '<polyline points="' + pts + '" fill="none" stroke="' + TEAL + '" stroke-width="2.5" stroke-linejoin="round"/>';
    values.forEach(function (val, i) {
      s += '<circle cx="' + X(i) + '" cy="' + Y(val) + '" r="4" fill="' + (i === values.length - 1 ? AMBER : TEAL) + '" stroke="#fff" stroke-width="1.5"><title>' + years[i] + ": " + fmt(val, opts.decimals || 0) + (opts.unit || "") + "</title></circle>";
    });
    var xs = [], ys = [];
    for (var i = 0; i < years.length; i++) { xs.push(X(i)); ys.push(years[i]); }
    s += axisLabels(s, xs, ys);
    return s + "</svg>";
  }

  /* Grouped bars: two series side by side (e.g. exports vs imports). */
  function groupedBarChart(years, a, b, labelA, labelB) {
    var max = Math.max.apply(null, a.concat(b));
    var step = niceStep(max), top = Math.ceil(max / step) * step;
    var plotW = W - PAD.l - PAD.r, plotH = H - PAD.t - PAD.b;
    var bw = plotW / years.length;
    var s = '<svg class="chart" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Grouped bar chart">';
    s += yTicks(top, step);
    for (var i = 0; i < years.length; i++) {
      var x = PAD.l + i * bw + bw * 0.14, w = bw * 0.34;
      var ha = plotH * a[i] / top, hb = plotH * b[i] / top;
      s += '<rect x="' + x.toFixed(1) + '" y="' + (PAD.t + plotH - ha).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + Math.max(ha, 1).toFixed(1) + '" rx="2" fill="' + TEAL + '"><title>' + labelA + " " + years[i] + ": $" + fmt(a[i]) + "bn</title></rect>";
      s += '<rect x="' + (x + w + 2).toFixed(1) + '" y="' + (PAD.t + plotH - hb).toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + Math.max(hb, 1).toFixed(1) + '" rx="2" fill="' + AMBER + '"><title>' + labelB + " " + years[i] + ": $" + fmt(b[i]) + "bn</title></rect>";
    }
    var xs = [], ys = [];
    for (i = 0; i < years.length; i++) { xs.push(PAD.l + i * bw + bw / 2); ys.push(years[i]); }
    s += axisLabels(s, xs, ys);
    return s + "</svg>";
  }

  /* Horizontal bar list: [{name, value}] with labels. */
  function hbarList(items, opts) {
    opts = opts || {};
    var max = Math.max.apply(null, items.map(function (d) { return d.value; }));
    var s = "";
    items.forEach(function (d) {
      var pct = (100 * d.value / max).toFixed(1);
      s += '<div style="margin:7px 0"><div style="display:flex;justify-content:space-between;font-size:14px"><span>' + esc(d.name) + '</span><strong>' + fmt(d.value, opts.decimals || 1) + (opts.unit || "%") + '</strong></div>' +
        '<div style="height:10px;background:#e8eeeb;border-radius:5px;margin-top:3px"><div style="width:' + pct + '%;height:10px;background:' + (opts.color || TEAL) + ';border-radius:5px"></div></div></div>';
    });
    return s;
  }

  /* Donut: [{name, share}] with a centre label. */
  function donut(items, centre) {
    var total = items.reduce(function (a, d) { return a + d.share; }, 0);
    var colours = [TEAL, AMBER, TEAL2, "#8fb8b1", "#e0b25e", "#5b6a66", "#c96f4a", "#7a9e7e", "#b3372a", "#9aa8a3"];
    var cx = 110, cy = 110, r = 82, ir = 52, acc = 0, paths = "";
    items.forEach(function (d, i) {
      var a0 = acc / total * 2 * Math.PI - Math.PI / 2, a1 = (acc + d.share) / total * 2 * Math.PI - Math.PI / 2;
      acc += d.share;
      var x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
      var x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
      var xi1 = cx + ir * Math.cos(a1), yi1 = cy + ir * Math.sin(a1);
      var xi0 = cx + ir * Math.cos(a0), yi0 = cy + ir * Math.sin(a0);
      var large = (a1 - a0) > Math.PI ? 1 : 0;
      paths += '<path d="M' + x0.toFixed(1) + " " + y0.toFixed(1) + " A" + r + " " + r + " 0 " + large + " 1 " + x1.toFixed(1) + " " + y1.toFixed(1) + " L" + xi1.toFixed(1) + " " + yi1.toFixed(1) + " A" + ir + " " + ir + " 0 " + large + " 0 " + xi0.toFixed(1) + " " + yi0.toFixed(1) + ' Z" fill="' + colours[i % colours.length] + '"><title>' + esc(d.name) + ": " + fmt(d.share, 1) + '%</title></path>';
    });
    var s = '<svg class="chart" viewBox="0 0 460 220" role="img" aria-label="Donut chart" style="max-width:460px">';
    s += paths;
    s += '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="17" font-weight="800" fill="#08332f">' + esc(centre) + "</text>";
    s += '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="11" fill="#5b6a66">of GDP</text>';
    var lx = 230, ly = 18;
    items.forEach(function (d, i) {
      s += '<rect x="' + lx + '" y="' + ly + '" width="11" height="11" rx="2" fill="' + colours[i % colours.length] + '"/>';
      s += '<text x="' + (lx + 17) + '" y="' + (ly + 10) + '" font-size="12" fill="#1d2624">' + esc(d.name) + " — " + fmt(d.share, 1) + "%</text>";
      ly += 20;
    });
    return s + "</svg>";
  }

  window.CHARTS = { fmt: fmt, barChart: barChart, lineChart: lineChart, groupedBarChart: groupedBarChart, hbarList: hbarList, donut: donut };
})();
