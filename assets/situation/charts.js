/** SVG charts in Dialectic colours. Bars and stacks accept a pointer drag. */
(function (root) {
  const NS = "http://www.w3.org/2000/svg";

  function el(name, attrs) {
    const node = document.createElementNS(NS, name);
    Object.keys(attrs || {}).forEach((key) => {
      if (attrs[key] != null) node.setAttribute(key, attrs[key]);
    });
    return node;
  }

  function clamp(v, lo, hi) {
    return Math.min(hi, Math.max(lo, v));
  }

  function snap(value, step) {
    if (!step) return value;
    return Math.round(value / step) * step;
  }

  function autoMax(spec) {
    let max = spec.min || 0;
    const lists = [spec.values || []];
    if (spec.mid) lists.push(spec.mid);
    if (spec.band) lists.push(spec.band.low || [], spec.band.high || []);
    (spec.actuals || []).forEach((mark) => {
      if (typeof mark.value === "number") lists.push([mark.value]);
    });
    (spec.series || []).forEach((series) => lists.push(series.values || []));
    if (spec.stack && spec.series && spec.series.length) {
      const count = spec.series[0].values.length;
      const totals = [];
      for (let i = 0; i < count; i++) {
        let sum = 0;
        spec.series.forEach((series) => { sum += series.values[i] || 0; });
        totals.push(sum);
      }
      lists.push(totals);
    }
    lists.forEach((list) => {
      list.forEach((value) => {
        if (typeof value === "number" && value > max) max = value;
      });
    });
    if (spec.max && spec.max > max) max = spec.max;
    const floor = spec.min || 0;
    if (!(max > floor)) max = floor + 1;
    return floor + (max - floor) * 1.18;
  }

  function geometry(spec) {
    const w = 720;
    const h = 268;
    const pad = { l: 46, r: 14, t: 14, b: 32 };
    return { w, h, pad, plotW: w - pad.l - pad.r, plotH: h - pad.t - pad.b, max: spec.max || autoMax(spec), min: spec.min || 0 };
  }

  function yOf(value, geo) {
    const t = (value - geo.min) / (geo.max - geo.min || 1);
    return geo.pad.t + (1 - clamp(t, 0, 1)) * geo.plotH;
  }

  function valueFromEvent(svg, event, geo) {
    const point = svg.createSVGPoint();
    point.x = event.clientX;
    point.y = event.clientY;
    const mapped = point.matrixTransform(svg.getScreenCTM().inverse());
    const t = (mapped.y - geo.pad.t) / geo.plotH;
    return geo.max - clamp(t, -0.08, 1.04) * (geo.max - geo.min);
  }

  function axis(svg, geo, years) {
    svg.appendChild(el("line", {
      x1: geo.pad.l, x2: geo.pad.l + geo.plotW, y1: geo.pad.t + geo.plotH, y2: geo.pad.t + geo.plotH,
      stroke: "rgba(255,255,255,0.35)",
    }));
    const ticks = 4;
    for (let t = 0; t <= ticks; t++) {
      const value = geo.min + ((geo.max - geo.min) * t) / ticks;
      const y = yOf(value, geo);
      svg.appendChild(el("line", {
        x1: geo.pad.l, x2: geo.pad.l + geo.plotW, y1: y, y2: y,
        stroke: "rgba(255,255,255,0.1)",
      }));
      const label = el("text", { x: geo.pad.l - 8, y: y + 4, "text-anchor": "end", fill: "rgba(255,255,255,0.72)", "font-size": "11" });
      label.textContent = compact(value);
      svg.appendChild(label);
    }
    const n = years.length;
    years.forEach((year, i) => {
      const x = geo.pad.l + ((i + 0.5) * geo.plotW) / n;
      const label = el("text", { x, y: geo.h - 10, "text-anchor": "middle", fill: "rgba(255,255,255,0.72)", "font-size": "11" });
      label.textContent = typeof year === "number" ? String(year).slice(2) : String(year);
      svg.appendChild(label);
    });
  }

  function compact(value) {
    const abs = Math.abs(value);
    if (abs >= 100) return Math.round(value).toString();
    if (abs >= 10) return (Math.round(value * 10) / 10).toString();
    return (Math.round(value * 100) / 100).toString();
  }

  function mount(host, getSpec, draw) {
    host.classList.add("plot");
    let index = null;
    let moved = false;

    function redraw() {
      const spec = getSpec();
      host.innerHTML = "";
      const geo = geometry(spec);
      const svg = el("svg", { viewBox: "0 0 " + geo.w + " " + geo.h, role: "group" });
      svg.appendChild(el("title")).textContent = spec.label || "Chart";
      draw(svg, spec, geo);
      host.appendChild(svg);
      host._geo = geo;
    }

    host.addEventListener("pointerdown", (event) => {
      const hit = event.target.closest("[data-i]");
      const spec = getSpec();
      if (!hit || !spec.onChange) return;
      index = +hit.getAttribute("data-i");
      moved = false;
      try { host.setPointerCapture(event.pointerId); } catch (err) { /* synthetic events */ }
      event.preventDefault();
    });
    host.addEventListener("pointermove", (event) => {
      if (index == null) return;
      moved = true;
      const spec = getSpec();
      const svg = host.querySelector("svg");
      if (!svg) return;
      const raw = valueFromEvent(svg, event, geometry(spec));
      spec.onChange(index, snap(Math.max(spec.min || 0, raw), spec.step || 0));
    });
    host.addEventListener("pointerup", (event) => {
      const spec = getSpec();
      if (index != null && !moved && spec.onSelectYear) spec.onSelectYear(spec.years[index]);
      index = null;
      if (host.hasPointerCapture && event.pointerId != null && host.hasPointerCapture(event.pointerId)) {
        host.releasePointerCapture(event.pointerId);
      }
      redraw();
    });
    host.addEventListener("keydown", (event) => {
      const hit = event.target.closest("[data-i]");
      const spec = getSpec();
      if (!hit || !spec.onChange) return;
      const dir = event.key === "ArrowUp" || event.key === "ArrowRight" ? 1 : event.key === "ArrowDown" || event.key === "ArrowLeft" ? -1 : 0;
      if (!dir) return;
      event.preventDefault();
      const i = +hit.getAttribute("data-i");
      const current = spec.values ? spec.values[i] : spec.series.find((s) => s.id === spec.active).values[i];
      spec.onChange(i, snap(Math.max(spec.min || 0, current + dir * (spec.step || 1)), spec.step || 1));
    });
    redraw();
    return { redraw };
  }

  function bars(host, getSpec) {
    return mount(host, getSpec, (svg, spec, geo) => {
      const years = spec.years;
      const n = years.length;
      axis(svg, geo, years);
      if (spec.band) {
        let d = "";
        years.forEach((_, i) => {
          const x = geo.pad.l + ((i + 0.5) * geo.plotW) / n;
          d += (i ? "L" : "M") + x + " " + yOf(spec.band.high[i] || 0, geo) + " ";
        });
        for (let i = n - 1; i >= 0; i--) {
          const x = geo.pad.l + ((i + 0.5) * geo.plotW) / n;
          d += "L" + x + " " + yOf(spec.band.low[i] || 0, geo) + " ";
        }
        svg.appendChild(el("path", { d, fill: "rgba(255,255,255,0.08)" }));
      }
      if (spec.mid) {
        const points = years.map((_, i) => {
          const x = geo.pad.l + ((i + 0.5) * geo.plotW) / n;
          return x + "," + yOf(spec.mid[i] || 0, geo);
        }).join(" ");
        svg.appendChild(el("polyline", { points, fill: "none", stroke: "#ffffff", "stroke-width": "1.6" }));
      }
      const gap = geo.plotW / n;
      const barW = Math.max(6, gap * 0.46);
      years.forEach((_, i) => {
        const x = geo.pad.l + (i + 0.5) * gap - barW / 2;
        const origin = yOf(Math.max(geo.min, 0) === 0 ? 0 : geo.min, geo);
        const y = yOf(spec.values[i] || 0, geo);
        const top = Math.min(origin, y);
        svg.appendChild(el("rect", {
          x, y: top, width: barW, height: Math.max(0, Math.abs(origin - y)), rx: "2",
          fill: "#E92C2C",
        }));
        const hit = el("rect", {
          "data-i": String(i), x: geo.pad.l + i * gap, y: geo.pad.t, width: gap, height: geo.plotH,
          fill: "transparent", tabindex: "0", role: "slider",
          "aria-label": years[i] + " " + (spec.label || ""),
          "aria-valuemin": String(geo.min),
          "aria-valuemax": String(Math.round(geo.max)),
          "aria-valuenow": String(spec.values[i] || 0),
        });
        svg.appendChild(hit);
      });
      (spec.actuals || []).forEach((mark, k) => {
        if (typeof mark.value !== "number") return;
        const i = years.indexOf(mark.year);
        if (i < 0) return;
        const x = geo.pad.l + (i + 0.5) * gap + (k - ((spec.actuals.length - 1) / 2)) * 7;
        const y = yOf(mark.value, geo);
        const diamond = el("path", {
          d: "M" + x + " " + (y - 6) + " L" + (x + 6) + " " + y + " L" + x + " " + (y + 6) + " L" + (x - 6) + " " + y + " Z",
          fill: "#050507", stroke: "#ffffff", "stroke-width": "1.4",
        });
        const title = el("title");
        title.textContent = mark.label + ": " + mark.value;
        diamond.appendChild(title);
        svg.appendChild(diamond);
      });
    });
  }

  function stacked(host, getSpec) {
    return mount(host, () => {
      const spec = getSpec();
      const active = spec.series.find((series) => series.id === spec.active) || spec.series[0];
      spec.values = active.values;
      spec.stack = true;
      return spec;
    }, (svg, spec, geo) => {
      const years = spec.years;
      const n = years.length;
      axis(svg, geo, years);
      const gap = geo.plotW / n;
      const barW = Math.max(8, gap * 0.52);
      years.forEach((_, i) => {
        let acc = 0;
        spec.series.forEach((series) => {
          const value = series.values[i] || 0;
          const y0 = yOf(acc, geo);
          acc += value;
          const y1 = yOf(acc, geo);
          svg.appendChild(el("rect", {
            x: geo.pad.l + (i + 0.5) * gap - barW / 2,
            y: y1,
            width: barW,
            height: Math.max(0, y0 - y1),
            fill: series.id === spec.active ? "#E92C2C" : series.fill,
          }));
        });
        svg.appendChild(el("rect", {
          "data-i": String(i),
          x: geo.pad.l + i * gap,
          y: geo.pad.t,
          width: gap,
          height: geo.plotH,
          fill: "transparent",
          tabindex: "0",
          role: "slider",
          "aria-label": (spec.active || "segment") + " " + years[i],
          "aria-valuenow": String((spec.values && spec.values[i]) || 0),
        }));
      });
      (spec.actuals || []).forEach((mark) => {
        if (typeof mark.value !== "number") return;
        const i = years.indexOf(mark.year);
        if (i < 0) return;
        const x = geo.pad.l + (i + 0.5) * gap;
        const y = yOf(mark.value, geo);
        const diamond = el("path", {
          d: "M" + x + " " + (y - 6) + " L" + (x + 6) + " " + y + " L" + x + " " + (y + 6) + " L" + (x - 6) + " " + y + " Z",
          fill: "#050507", stroke: "#ffffff", "stroke-width": "1.4",
        });
        const tip = el("title");
        tip.textContent = mark.label + ": " + mark.value;
        diamond.appendChild(tip);
        svg.appendChild(diamond);
      });
    });
  }

  function donut(host, spec) {
    host.innerHTML = "";
    const svg = el("svg", { viewBox: "0 0 220 220", role: "img" });
    const total = spec.slices.reduce((sum, slice) => sum + Math.max(0, slice.value || 0), 0);
    const title = el("title");
    title.textContent = spec.label || "Mix";
    svg.appendChild(title);
    const live = spec.slices.filter((slice) => slice.value > 0);
    if (!(total > 0)) {
      svg.appendChild(el("circle", { cx: 110, cy: 110, r: 72, fill: "none", stroke: "rgba(255,255,255,0.2)", "stroke-width": "22" }));
      host.appendChild(svg);
      return;
    }
    if (live.length === 1) {
      svg.appendChild(el("circle", { cx: 110, cy: 110, r: 72, fill: live[0].fill }));
      svg.appendChild(el("circle", { cx: 110, cy: 110, r: 46, fill: "#25252C" }));
      host.appendChild(svg);
      return;
    }
    let angle = -Math.PI / 2;
    spec.slices.forEach((slice) => {
      const value = Math.max(0, slice.value || 0);
      if (!value) return;
      const sweep = (value / total) * Math.PI * 2;
      const r = 72;
      const large = sweep > Math.PI ? 1 : 0;
      const x0 = 110 + r * Math.cos(angle);
      const y0 = 110 + r * Math.sin(angle);
      const x1 = 110 + r * Math.cos(angle + sweep);
      const y1 = 110 + r * Math.sin(angle + sweep);
      const path = el("path", {
        d: "M 110 110 L " + x0 + " " + y0 + " A " + r + " " + r + " 0 " + large + " 1 " + x1 + " " + y1 + " Z",
        fill: slice.fill,
      });
      const tip = el("title");
      tip.textContent = slice.label + ": " + spec.format(slice.value);
      path.appendChild(tip);
      svg.appendChild(path);
      angle += sweep;
    });
    svg.appendChild(el("circle", { cx: 110, cy: 110, r: 46, fill: "#25252C" }));
    host.appendChild(svg);
  }

  function groups(host, spec) {
    host.innerHTML = "";
    const geo = geometry({
      values: spec.series.reduce((all, series) => all.concat(series.values), []),
      min: 0,
    });
    const svg = el("svg", { viewBox: "0 0 " + geo.w + " " + geo.h, role: "img" });
    const cats = spec.categories;
    axis(svg, geo, cats.map((category) => category.tick || category.label));
    const gap = geo.plotW / cats.length;
    const seriesCount = spec.series.length;
    const barW = Math.max(4, (gap * 0.72) / seriesCount);
    cats.forEach((_, i) => {
      spec.series.forEach((series, s) => {
        const value = series.values[i] || 0;
        const x = geo.pad.l + i * gap + (gap - seriesCount * barW) / 2 + s * barW;
        const y = yOf(Math.max(0, value), geo);
        const base = geo.pad.t + geo.plotH;
        svg.appendChild(el("rect", {
          x, y, width: barW - 2, height: Math.max(0, base - y),
          fill: series.fill,
        }));
      });
    });
    host.appendChild(svg);
  }

  function era(host, getSpec) {
    host.classList.add("era");
    let cut = 1;
    function draw() {
      const spec = getSpec();
      host.innerHTML = "";
      const bar = document.createElement("div");
      bar.className = "era-bar";
      bar.innerHTML = "<span class='era-a' style='width:" + (spec.w5 * 100) + "%'>1–5</span>"
        + "<span class='era-b' style='width:" + (spec.w10 * 100) + "%'>5–10</span>"
        + "<span class='era-c' style='width:" + (Math.max(0, 1 - spec.w5 - spec.w10) * 100) + "%'>10–20</span>";
      host.appendChild(bar);
      const note = document.createElement("p");
      note.className = "era-readout";
      note.textContent = Math.round(spec.w5 * 100) + " / " + Math.round(spec.w10 * 100) + " / " + Math.round((1 - spec.w5 - spec.w10) * 100);
      host.appendChild(note);
    }
    function nearest(event) {
      const spec = getSpec();
      const bar = host.querySelector(".era-bar");
      const rect = bar.getBoundingClientRect();
      const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      cut = Math.abs(x - spec.w5) <= Math.abs(x - (spec.w5 + spec.w10)) ? 1 : 2;
      return x;
    }
    host.addEventListener("pointerdown", (event) => {
      try { host.setPointerCapture(event.pointerId); } catch (err) { /* synthetic events */ }
      const x = nearest(event);
      getSpec().onCut(cut, x);
    });
    host.addEventListener("pointermove", (event) => {
      if (!host.hasPointerCapture || !host.hasPointerCapture(event.pointerId)) return;
      const bar = host.querySelector(".era-bar");
      const rect = bar.getBoundingClientRect();
      const x = clamp((event.clientX - rect.left) / rect.width, 0, 1);
      getSpec().onCut(cut, x);
    });
    draw();
    return { redraw: draw };
  }

  root.SituationCharts = { bars, stacked, donut, groups, era, autoMax };
})(typeof globalThis !== "undefined" ? globalThis : this);
