/* Indonesia in Numbers — router and controls. Hash routing: #/overview, #/population, … */
(function () {
  var app = document.getElementById("app");

  window.STATE = {
    year: 2024,
    charts: { population: "bar", gdp: "bar", inflation: "bar", life: "line", schooling: "bar" },
    labourTab: "sector",
    regionQuery: "",
    regionSort: { key: "pop", dir: -1 }
  };

  var ROUTES = ["overview", "population", "economy", "prices", "labour", "health", "education", "regions", "trade", "sources"];

  function route() {
    var hash = window.location.hash || "#/";
    var name = hash.replace(/^#\/?/, "").split("/")[0] || "overview";
    if (ROUTES.indexOf(name) === -1) name = "overview";
    return name;
  }

  function render() {
    var name = route();
    var view = window.VIEWS[name] || window.VIEWS.overview;
    app.innerHTML = view();
    document.title = "Indonesia in Numbers — " + name.charAt(0).toUpperCase() + name.slice(1);
    var links = document.querySelectorAll("#mainNav a");
    for (var i = 0; i < links.length; i++) {
      links[i].classList.toggle("active", links[i].getAttribute("data-route") === name);
    }
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", render);

  /* Menu toggle (phone). */
  document.getElementById("navToggle").addEventListener("click", function () {
    var nav = document.getElementById("mainNav");
    var open = nav.classList.toggle("open");
    this.setAttribute("aria-expanded", String(open));
  });
  document.getElementById("mainNav").addEventListener("click", function (e) {
    if (e.target.tagName === "A") {
      document.getElementById("mainNav").classList.remove("open");
      document.getElementById("navToggle").setAttribute("aria-expanded", "false");
    }
  });

  /* All in-page controls, by delegation so re-renders keep working. */
  app.addEventListener("change", function (e) {
    var t = e.target;
    if (t.hasAttribute("data-year-select")) {
      window.STATE.year = Number(t.value);
      render();
    }
  });
  app.addEventListener("input", function (e) {
    var t = e.target;
    if (t.hasAttribute("data-region-search")) {
      window.STATE.regionQuery = t.value;
      /* Re-render only the table area to keep focus in the search box. */
      var keep = t.value;
      render();
      var box = document.querySelector("[data-region-search]");
      if (box) {
        box.value = keep;
        box.focus();
        box.setSelectionRange(box.value.length, box.value.length);
      }
    }
  });
  app.addEventListener("click", function (e) {
    var t = e.target.closest("[data-chart-toggle],[data-labour-tab],[data-sort]");
    if (!t) return;
    if (t.hasAttribute("data-chart-toggle")) {
      window.STATE.charts[t.getAttribute("data-chart-toggle")] = t.getAttribute("data-type");
      render();
    } else if (t.hasAttribute("data-labour-tab")) {
      window.STATE.labourTab = t.getAttribute("data-labour-tab");
      render();
    } else if (t.hasAttribute("data-sort")) {
      var key = t.getAttribute("data-sort");
      var s = window.STATE.regionSort;
      if (s.key === key) s.dir = -s.dir; else s = { key: key, dir: key === "name" ? 1 : -1 };
      window.STATE.regionSort = s;
      render();
    }
  });

  render();
})();
