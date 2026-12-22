// Charts for _projects/popularity-vs-itemcf.md.
// Numbers come from the metrics.csv files and cross_dataset.csv in
// https://github.com/cwzhang05/popularity-vs-itemcf
(function () {
  const H = [1, 3, 5, 10];
  const SERIES = [
    { key: "item", name: "ItemCF", color: "var(--s-item)" },
    { key: "all", name: "All-time popularity", color: "var(--s-all)" },
    { key: "recent", name: "Recent popularity", color: "var(--s-recent)" },
  ];
  // max and step set the vertical axis; out is the out-of-catalog share;
  // ratio is ItemCF's best recall divided by all-time popularity's recall.
  const DATA = [
    { name: "Yelp", users: "19,213", window: "30-day", item: [0.009469, 0.01263, 0.014904, 0.01968], all: 0.005392, recent: 0.006576, max: 0.02, step: 0.01, out: 0.1186, ratio: 3.65 },
    { name: "MovieLens 32M", users: "7,439", window: "30-day", item: [0.049486, 0.06595, 0.073058, 0.07771], all: 0.041826, recent: 0.08871, max: 0.1, step: 0.05, out: 0.1585, ratio: 1.86 },
    { name: "Amazon Video Games", users: "1,811", window: "30-day", item: [0.003803, 0.005659, 0.007189, 0.006763], all: 0.010277, recent: 0.057662, max: 0.06, step: 0.03, out: 0.3872, ratio: 0.7 },
    { name: "KuaiRand-27K", users: "12,118", window: "7-day", item: [0.000776, 0.001033, 0.000893, 0.000862], all: 0.001177, recent: 0.001581, max: 0.002, step: 0.001, out: 0.6471, ratio: 0.88 },
    { name: "KuaiRand-1K", users: "194", window: "7-day", item: [0.001902, 0.002142, 0.003259, 0.001798], all: 0.00448, recent: 0.004894, max: 0.006, step: 0.003, out: 0.8988, ratio: 0.73 },
  ];
  const CONTEXT = [
    {
      name: "KuaiRand-27K",
      itemcf: 0.000862,
      bars: [["One-day popularity", 0.003997], ["Seven-day popularity", 0.001581], ["All-time popularity", 0.001177], ["ItemCF", 0.000862]],
    },
    {
      name: "Yelp",
      itemcf: 0.01968,
      bars: [["Popularity in the user's city", 0.033458], ["ItemCF", 0.01968], ["30-day popularity", 0.006576], ["All-time popularity", 0.005392]],
    },
  ];
  const pct = (v, digits = 2) => (v * 100).toFixed(digits) + "%";

  function el(tag, attrs, parent, text) {
    const node = document.createElement(tag);
    for (const k in attrs) node.setAttribute(k, attrs[k]);
    if (text !== undefined) node.textContent = text;
    if (parent) parent.appendChild(node);
    return node;
  }

  function svgEl(tag, attrs, parent, text) {
    const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const k in attrs) {
      // Colors are CSS variables, which only work as style properties.
      if (k === "fill" || k === "stroke") node.style[k] = attrs[k];
      else node.setAttribute(k, attrs[k]);
    }
    if (text !== undefined) node.textContent = text;
    if (parent) parent.appendChild(node);
    return node;
  }

  function tooltip(root) {
    const tip = el("div", { class: "pvi-tip" }, root);
    tip.hidden = true;
    return {
      show(target, title, rows) {
        tip.replaceChildren();
        el("div", {}, tip, title);
        rows.forEach(([value, label, color]) => {
          const row = el("div", {}, tip);
          if (color) el("span", { class: "pvi-key", style: "background:" + color }, row);
          el("b", {}, row, value);
          row.appendChild(document.createTextNode(label));
        });
        tip.hidden = false;
        const box = root.getBoundingClientRect();
        const t = target.getBoundingClientRect();
        const x = t.left - box.left + t.width / 2;
        const flip = x + 12 + tip.offsetWidth > box.width;
        tip.style.left = Math.max(0, flip ? x - tip.offsetWidth - 12 : x + 12) + "px";
        tip.style.top = Math.max(0, t.top - box.top + t.height / 2 - tip.offsetHeight / 2) + "px";
      },
      hide() {
        tip.hidden = true;
      },
    };
  }

  function interactive(node, label, show, hide) {
    node.setAttribute("tabindex", "0");
    node.setAttribute("role", "img");
    node.setAttribute("aria-label", label);
    ["pointerenter", "focus"].forEach((e) => node.addEventListener(e, show));
    ["pointerleave", "blur"].forEach((e) => node.addEventListener(e, hide));
  }

  function table(root, head, rows) {
    const details = el("details", {}, root);
    el("summary", {}, details, "Show the numbers");
    const t = el("table", {}, el("div", { class: "pvi-scroll" }, details));
    const headRow = el("tr", {}, el("thead", {}, t));
    head.forEach((c) => el("th", { scope: "col" }, headRow, c));
    const body = el("tbody", {}, t);
    rows.forEach((r) => {
      const tr = el("tr", {}, body);
      r.forEach((c) => el("td", {}, tr, c));
    });
  }

  // Redraws when the container width changes, so text keeps its real size.
  function responsive(host, draw) {
    let last = 0;
    const run = () => {
      const w = Math.round(host.clientWidth);
      if (!w || w === last) return;
      last = w;
      host.replaceChildren();
      draw(host, w);
    };
    run();
    new ResizeObserver(run).observe(host);
  }

  function history(root) {
    const legend = el("div", { class: "pvi-legend" }, root);
    SERIES.forEach((s) => {
      const item = el("span", {}, legend);
      el("span", { class: "pvi-key", style: "background:" + s.color }, item);
      item.appendChild(document.createTextNode(s.name));
    });
    const panels = el("div", { class: "pvi-panels" }, root);
    const tip = tooltip(root);
    DATA.forEach((d) => {
      const panel = el("div", { class: "pvi-panel" }, panels);
      el("h4", {}, panel, d.name);
      el("p", {}, panel, d.users + " users, " + d.window + " recent window");
      const valueAt = (s, i) => (s.key === "item" ? d.item[i] : d[s.key]);
      responsive(el("div", {}, panel), (host, w) => {
        const m = { l: 40, r: 12, t: 10, b: 38 };
        const h = 190;
        const svg = svgEl("svg", { height: h, viewBox: `0 0 ${w} ${h}` }, host);
        const x = (v) => m.l + 8 + ((v - 1) / 9) * (w - m.l - m.r - 16);
        const y = (v) => h - m.b - (v / d.max) * (h - m.t - m.b);
        for (let i = 0; i <= Math.round(d.max / d.step); i++) {
          const v = i * d.step;
          svgEl("line", { x1: m.l, x2: w - m.r, y1: y(v), y2: y(v), stroke: i ? "var(--v-grid)" : "var(--v-axis)" }, svg);
          svgEl("text", { x: m.l - 6, y: y(v) + 4, "text-anchor": "end" }, svg, i ? pct(v, 1) : "0");
        }
        H.forEach((v) => svgEl("text", { x: x(v), y: h - m.b + 16, "text-anchor": "middle" }, svg, v));
        svgEl("text", { x: (m.l + w - m.r) / 2, y: h - 4, "text-anchor": "middle" }, svg, "known items per user");
        const guide = svgEl("line", { y1: m.t, y2: h - m.b, stroke: "var(--v-axis)", visibility: "hidden" }, svg);
        SERIES.slice()
          .reverse()
          .forEach((s) => {
            const points = H.map((v, i) => [x(v), y(valueAt(s, i))]);
            svgEl("polyline", { points: points.join(" "), fill: "none", stroke: s.color, "stroke-width": 2, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
            if (s.key !== "item") return;
            points.forEach(([cx, cy]) => svgEl("circle", { cx, cy, r: 4.5, fill: s.color, stroke: "var(--v-surface)", "stroke-width": 2 }, svg));
          });
        H.forEach((v, i) => {
          const left = i ? (x(H[i - 1]) + x(v)) / 2 : m.l;
          const right = i < H.length - 1 ? (x(v) + x(H[i + 1])) / 2 : w - m.r;
          const hit = svgEl("rect", { x: left, y: m.t, width: right - left, height: h - m.t - m.b, fill: "transparent" }, svg);
          const rows = SERIES.map((s) => [pct(valueAt(s, i)), s.name, s.color]);
          const title = d.name + ", " + v + (v === 1 ? " known item" : " known items");
          const show = () => {
            guide.setAttribute("x1", x(v));
            guide.setAttribute("x2", x(v));
            guide.setAttribute("visibility", "visible");
            tip.show(hit, title, rows);
          };
          const hide = () => {
            guide.setAttribute("visibility", "hidden");
            tip.hide();
          };
          interactive(hit, title + ": " + rows.map((r) => r[1] + " " + r[0]).join(", "), show, hide);
        });
      });
    });
    el("p", { class: "pvi-note" }, root, "Each panel has its own vertical scale: compare the shapes, not the heights.");
    table(
      root,
      ["Dataset", "ItemCF, 1 item", "3 items", "5 items", "10 items", "All-time", "Recent"],
      DATA.map((d) => [d.name].concat(d.item.map((v) => pct(v)), pct(d.all), pct(d.recent)))
    );
  }

  function turnover(root) {
    const host = el("div", {}, root);
    const tip = tooltip(root);
    responsive(host, (_, w) => {
      const m = { l: 44, r: 20, t: 30, b: 42 };
      const h = 320;
      const svg = svgEl("svg", { height: h, viewBox: `0 0 ${w} ${h}` }, host);
      const x = (v) => m.l + v * (w - m.l - m.r);
      const y = (v) => h - m.b - (v / 4) * (h - m.t - m.b);
      svgEl("text", { x: 0, y: 12 }, svg, "Best ItemCF recall ÷ all-time popularity recall");
      for (let v = 0; v <= 4; v++) {
        svgEl("line", { x1: m.l, x2: w - m.r, y1: y(v), y2: y(v), stroke: v ? "var(--v-grid)" : "var(--v-axis)" }, svg);
        svgEl("text", { x: m.l - 8, y: y(v) + 4, "text-anchor": "end" }, svg, v + "×");
      }
      [0, 0.25, 0.5, 0.75, 1].forEach((v) => svgEl("text", { x: x(v), y: h - m.b + 18, "text-anchor": "middle" }, svg, v * 100 + "%"));
      svgEl("text", { x: (m.l + w - m.r) / 2, y: h - 4, "text-anchor": "middle" }, svg, "Out-of-catalog share of future items");
      svgEl("line", { x1: m.l, x2: w - m.r, y1: y(1), y2: y(1), stroke: "var(--v-ink2)", "stroke-width": 1.5, "stroke-dasharray": "6 4" }, svg);
      svgEl("text", { x: w - m.r, y: y(1) - 8, "text-anchor": "end" }, svg, "1×: equal recall");
      DATA.forEach((d) => {
        const below = d.ratio < 1;
        const label = w < 480 ? d.name.replace(" Video Games", "").replace("KuaiRand", "KR") : d.name;
        const g = svgEl("g", {}, svg);
        const cx = x(d.out);
        const cy = y(d.ratio);
        svgEl("circle", { cx, cy, r: 16, fill: "transparent" }, g);
        svgEl("circle", { cx, cy, r: 6, fill: "var(--s-item)", stroke: "var(--v-surface)", "stroke-width": 2 }, g);
        svgEl("text", { class: "strong", x: below ? cx : cx + 12, y: below ? cy + 21 : cy + 4, "text-anchor": below ? "middle" : "start" }, svg, label);
        const rows = [
          [d.ratio.toFixed(2) + "×", "all-time popularity"],
          [pct(d.out, 1), "of future items are new"],
        ];
        interactive(g, d.name + ": " + rows.map((r) => r.join(" ")).join(", "), () => tip.show(g, d.name, rows), tip.hide);
      });
    });
    table(
      root,
      ["Dataset", "Out-of-catalog share", "Best ItemCF ÷ all-time popularity"],
      DATA.map((d) => [d.name, pct(d.out, 1), d.ratio.toFixed(2) + "×"])
    );
  }

  function context(root) {
    const panels = el("div", { class: "pvi-panels" }, root);
    const tip = tooltip(root);
    CONTEXT.forEach((d) => {
      const panel = el("div", { class: "pvi-panel" }, panels);
      el("h4", {}, panel, d.name);
      el("p", {}, panel, "Recall@20 with 10 known items per user");
      responsive(el("div", {}, panel), (host, w) => {
        const row = 44;
        const svg = svgEl("svg", { height: d.bars.length * row, viewBox: `0 0 ${w} ${d.bars.length * row}` }, host);
        d.bars.forEach(([name, v], i) => {
          const len = (v / d.bars[0][1]) * (w - 60);
          const top = i * row + 20;
          const g = svgEl("g", {}, svg);
          svgEl("rect", { x: 0, y: i * row, width: w, height: row, fill: "transparent" }, g);
          svgEl("text", { class: "strong", x: 0, y: top - 6 }, g, name);
          svgEl("path", { d: `M0 ${top}H${len - 4}a4 4 0 0 1 4 4v8a4 4 0 0 1 -4 4H0z`, fill: "var(--s-item)" }, g);
          svgEl("text", { class: "strong", x: len + 6, y: top + 12 }, g, pct(v));
          const rows = [
            [pct(v), "Recall@20"],
            [(v / d.itemcf).toFixed(1) + "×", "ItemCF"],
          ];
          interactive(g, d.name + ", " + name + ": " + pct(v), () => tip.show(g, name, rows), tip.hide);
        });
      });
    });
    table(
      root,
      ["Dataset", "Method", "Recall@20"],
      CONTEXT.flatMap((d) => d.bars.map((b) => [d.name, b[0], pct(b[1])]))
    );
  }

  [
    ["pvi-history", history],
    ["pvi-turnover", turnover],
    ["pvi-context", context],
  ].forEach(([id, draw]) => {
    const root = document.getElementById(id);
    if (root) draw(root);
  });
})();
