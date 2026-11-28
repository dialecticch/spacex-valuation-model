(function () {
  const S = window.SituationScenario;
  const Charts = window.SituationCharts;
  const Feed = window.SituationFeed;
  const YEARS = S.YEARS;
  const FILLS = {
    consumer: "#E92C2C",
    business: "#ffffff",
    government: "rgba(255,255,255,0.72)",
    maritime: "rgba(255,255,255,0.45)",
    aviation: "rgba(255,255,255,0.22)",
  };
  const NAMES = {
    consumer: "Consumer",
    business: "Business / enterprise",
    government: "Government",
    maritime: "Maritime",
    aviation: "Aviation",
  };

  const state = {
    session: null,
    valued: null,
    marks: [],
    news: [],
    playlist: [],
    segment: "consumer",
    year: 2030,
    mix: "users",
    videoItem: null,
  };
  const charts = {};
  const syncs = [];

  const top = document.getElementById("top");
  const stage = document.getElementById("stage");
  const side = document.getElementById("side");
  const status = document.getElementById("status");

  function money(perShare) {
    return "$" + perShare.toFixed(2);
  }
  function billions(value) {
    const abs = Math.abs(value);
    const sign = value < 0 ? "−" : "";
    if (abs >= 1000) return sign + "$" + (abs / 1000).toFixed(2) + "T";
    return sign + "$" + abs.toFixed(1) + "B";
  }
  function text(node, value) {
    node.textContent = value;
  }

  function bandOf(pick) {
    const cases = state.valued.preset.cases;
    const low = [];
    const high = [];
    const mid = [];
    for (let i = 0; i < 10; i++) {
      const values = ["bear", "base", "bull"].map((name) => pick(cases[name])[i] || 0);
      low.push(Math.min.apply(null, values));
      high.push(Math.max.apply(null, values));
      mid.push(pick(cases.base)[i] || 0);
    }
    return { low, high, mid };
  }

  function marks(chart) {
    const out = [];
    state.marks.filter((mark) => mark.chart === chart).forEach((mark) => {
      const scale = mark.chart === "rent" ? 1 / 12 : 1;
      const label = mark.label + " · " + mark.source;
      if (typeof mark.value === "number") {
        out.push({ year: mark.year, value: mark.value * scale, label });
      } else if (mark.value && typeof mark.value.low === "number") {
        out.push({ year: mark.year, value: mark.value.low * scale, label: label + " low " + mark.value.low });
        out.push({ year: mark.year, value: mark.value.high * scale, label: label + " high " + mark.value.high });
      }
    });
    return out;
  }

  function apply(result) {
    if (!result.ok) {
      status.textContent = result.reason === "negative"
        ? "That edit gave a segment a negative enterprise value, so it was put back."
        : "The discount rate has to stay above terminal growth, so that edit was put back.";
    } else status.textContent = "";
    state.valued = (result.value) || S.value(state.session);
    paint();
  }

  function header() {
    top.innerHTML = "";
    const brand = document.createElement("div");
    brand.className = "brand";
    brand.innerHTML = "<p class='eyebrow'>Dialectic · spacex.dialectic.com</p><h1>Monitoring <span>the Situation</span></h1><p>SpaceX, valued live from physical inputs. You are looking at Dialectic’s v11 base until you move something.</p>";
    const fv = document.createElement("div");
    fv.className = "fv";
    fv.innerHTML = "<strong id='fv-num'></strong><p class='delta' id='fv-delta'></p>";
    const actions = document.createElement("div");
    actions.className = "actions";
    actions.innerHTML = "<a href='memorandum.html'>Memorandum</a><button type='button' id='download'>Download report</button><button type='button' id='reset'>Reset</button><button type='button' class='primary' id='signin'>Sign in</button>";
    top.append(brand, fv, actions);
    document.getElementById("download").addEventListener("click", () => window.SituationPdf.download(reportData()));
    document.getElementById("reset").addEventListener("click", () => {
      state.valued = S.reset(state.session);
      status.textContent = "Back to the Dialectic base case.";
      paint();
    });
    document.getElementById("signin").addEventListener("click", () => window.SituationAuth.open());
  }

  function card(kicker, title) {
    const section = document.createElement("section");
    section.className = "card";
    section.innerHTML = "<p class='kicker'></p><h2></h2><p class='note'></p><div class='host'></div><div class='extra'></div>";
    text(section.querySelector(".kicker"), kicker);
    text(section.querySelector("h2"), title);
    stage.appendChild(section);
    return {
      note: section.querySelector(".note"),
      host: section.querySelector(".host"),
      extra: section.querySelector(".extra"),
    };
  }

  function editor(extra, getValues, onChange, min, max, step) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "text-btn";
    button.textContent = "Edit every year";
    const grid = document.createElement("div");
    grid.className = "year-grid";
    grid.hidden = true;
    YEARS.forEach((year, index) => {
      const label = document.createElement("label");
      const span = document.createElement("span");
      span.textContent = String(year);
      const input = document.createElement("input");
      input.type = "range";
      input.min = String(min);
      input.max = String(max);
      input.step = String(step);
      const output = document.createElement("output");
      input.addEventListener("input", () => onChange(index, +input.value));
      label.append(span, input, output);
      grid.appendChild(label);
    });
    button.addEventListener("click", () => {
      grid.hidden = !grid.hidden;
      button.textContent = grid.hidden ? "Edit every year" : "Hide year sliders";
    });
    extra.append(button, grid);
    syncs.push(() => {
      const values = getValues();
      grid.querySelectorAll("input").forEach((input, index) => {
        if (document.activeElement === input) return;
        input.value = String(values[index] || 0);
        input.parentElement.querySelector("output").textContent = String(Math.round((values[index] || 0) * 100) / 100);
      });
    });
  }

  function slider(parent, label, min, max, step, get, set) {
    const wrap = document.createElement("label");
    const span = document.createElement("span");
    const input = document.createElement("input");
    const output = document.createElement("output");
    input.type = "range";
    input.min = String(min);
    input.max = String(max);
    input.step = String(step);
    span.textContent = label;
    input.addEventListener("input", () => set(+input.value));
    wrap.append(span, input, output);
    parent.appendChild(wrap);
    syncs.push(() => {
      if (document.activeElement === input) return;
      const value = get();
      input.value = String(value);
      output.textContent = String(Math.round(value * 1000) / 1000);
    });
  }

  function build() {
    header();
    const compare = document.createElement("div");
    compare.className = "compare";
    compare.id = "compare";
    ["bear", "base", "yours", "bull"].forEach((name) => {
      const article = document.createElement("article");
      if (name === "yours") article.className = "yours";
      article.innerHTML = "<p></p><strong></strong>";
      article.querySelector("p").textContent = name === "yours" ? "Your scenario" : name;
      article.dataset.case = name;
      compare.appendChild(article);
    });
    stage.appendChild(compare);

    const era = card("Horizon blend", "Weight on years 1–5, 5–10 and 10–20");
    era.note.textContent = "Drag the boundary. v11 uses 65 / 30 / 5. This blend is inside your scenario. Bear, base and bull stay on 65 / 30 / 5.";
    charts.era = Charts.era(era.host, () => {
      const w = S.weights(state.session);
      return {
        w5: w.horizon5,
        w10: w.horizon10,
        w20: w.horizon20,
        onCut: (cut, position) => apply(S.setEraCut(state.session, cut, position)),
      };
    });

    const sotp = card("Sum of the parts", "Enterprise value by segment");
    sotp.note.textContent = "Axis in $ billions. In each group the bars run bear, base, your scenario (red) and bull. Segment values sum to more than the consolidated total because the cellular and M&A provision sits only in consolidated capex, as in the workbook.";
    charts.sotp = { redraw: () => Charts.groups(sotp.host, sotpSpec()) };

    const flow = card("Cash flow", "Revenue and unlevered free cash flow");
    flow.note.textContent = "2026 is the workbook’s fourth-quarter stub, not a full year. Later years are full years.";
    const flowSplit = document.createElement("div");
    flowSplit.className = "split";
    const revHost = document.createElement("div");
    const ufcfHost = document.createElement("div");
    flowSplit.append(revHost, ufcfHost);
    flow.host.replaceWith(flowSplit);
    charts.revenue = Charts.stacked(revHost, revenueSpec);
    charts.ufcf = Charts.bars(ufcfHost, ufcfSpec);

    const star = card("Starlink", "Users by segment");
    star.note.innerHTML = "Consumer subscribers and ARPU are v11 inputs. Business, government, maritime and aviation counts are not disclosed. <span class='assumption'>Assumption</span> An equal split of enterprise and government revenue is shown in the donut and does not change fair value until you set both users and an ARPU.";
    const legend = document.createElement("div");
    legend.className = "legend";
    legend.id = "segment-legend";
    Object.keys(NAMES).forEach((id) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.segment = id;
      button.innerHTML = "<i class='swatch'></i>" + NAMES[id];
      button.querySelector(".swatch").style.background = FILLS[id];
      button.addEventListener("click", () => {
        state.segment = id;
        paint();
      });
      legend.appendChild(button);
    });
    star.extra.appendChild(legend);
    const split = document.createElement("div");
    split.className = "split";
    const usersHost = document.createElement("div");
    const donutWrap = document.createElement("div");
    donutWrap.className = "donut-wrap";
    donutWrap.innerHTML = "<div class='mode'><button type='button' class='mode-btn' data-mix='users'>Users</button><button type='button' class='mode-btn' data-mix='revenue'>Revenue</button></div><div id='donut'></div><p class='note' id='donut-note'></p>";
    split.append(usersHost, donutWrap);
    star.host.replaceWith(split);
    donutWrap.querySelectorAll(".mode-btn").forEach((button) => {
      button.addEventListener("click", () => {
        state.mix = button.dataset.mix;
        paint();
      });
    });
    charts.users = Charts.stacked(usersHost, usersSpec);
    editor(star.extra, () => segmentUsers(state.segment), (index, value) => {
      if (state.segment === "consumer") apply(S.setConsumerYearEnd(state.session, index, value));
      else apply(S.setSegmentUsers(state.session, state.segment, index, value));
    }, 0, 250, state.segment === "consumer" ? 0.1 : 0.1);

    const arpu = card("Starlink", "ARPU per month, selected segment");
    arpu.note.id = "arpu-note";
    charts.arpu = Charts.bars(arpu.host, arpuSpec);
    editor(arpu.extra, () => arpuSeries(state.segment), (index, value) => {
      if (state.segment === "consumer") apply(S.setSeries(state.session, "starlink", "arpu", index, value, 0));
      else apply(S.setSegmentArpu(state.session, state.segment, index, value, "assumption"));
    }, 0, 200, 1);

    const shares = document.createElement("div");
    shares.className = "sliders";
    shares.id = "shares";
    arpu.extra.appendChild(shares);
    S.SEGMENTS.forEach((name) => {
      slider(shares, NAMES[name] + " share of enterprise revenue", 0, 1, 0.01, () => state.session.segments.shares[name], (value) => apply(S.setSegmentShare(state.session, name, value)));
    });

    const mobile = card("Starlink", "Direct-to-cell subscribers, year-end");
    mobile.note.textContent = "Starlink Mobile, millions. Separate from the five connectivity segments. 2026 is zero in v11; service is modeled from 2028.";
    charts.mobile = Charts.bars(mobile.host, () => seriesSpec("Starlink Mobile", (c) => c.physical.mobile, (i, v) => S.setSeries(state.session, "starlink", "mobileYe", i, v, 0), [], 0.5));
    editor(mobile.extra, () => state.session.custom.starlink.mobileYe, (i, v) => apply(S.setSeries(state.session, "starlink", "mobileYe", i, v, 0)), 0, 300, 0.5);

    const ship = card("Launch", "Starship flights per year");
    ship.note.id = "ship-note";
    charts.starship = Charts.bars(ship.host, () => seriesSpec("Starship flights", (c) => c.physical.starship, (i, v) => S.setStarship(state.session, i, v), marks("starship"), 1));
    editor(ship.extra, () => state.session.custom.launch.starshipFlights, (i, v) => apply(S.setStarship(state.session, i, v)), 0, 1500, 1);

    const falcon = card("Launch", "Falcon 9 flights per year");
    falcon.note.textContent = "v11 retires Falcon 9: Starlink flights end after 2027 and customer missions after 2028. Drag a later year up to keep some flying, including from the Cape. The diamond is the 2026 year-to-date actual, not a full-year total.";
    charts.falcon = Charts.bars(falcon.host, () => seriesSpec("Falcon 9", (c) => c.physical.uses.falcon, (i, v) => S.setFalconTotal(state.session, i, v), marks("falcon"), 1));
    editor(falcon.extra, () => state.valued.yours.physical.uses.falcon, (i, v) => apply(S.setFalconTotal(state.session, i, v)), 0, 200, 1);

    const gw = card("Terrestrial compute", "Installed base, gigawatts");
    gw.note.textContent = "Dragging a year keeps later annual builds the same and moves the level. From the demand-cap year, installed gigawatts cannot rise through the cap. Diamonds are disclosed actuals, not year-end.";
    charts.gw = Charts.bars(gw.host, () => seriesSpec("Installed GW", (c) => c.physical.gw, (i, v) => S.setInstalledGw(state.session, i, v), marks("gw"), 0.1));
    editor(gw.extra, () => state.valued.yours.physical.gw, (i, v) => apply(S.setInstalledGw(state.session, i, v)), 0, 80, 0.1);

    const build = card("Terrestrial compute", "Build per year, gigawatts");
    build.note.textContent = "New gigawatts added that year. 2026 is measured from the 1.7 GW already installed at 30 September.";
    charts.build = Charts.bars(build.host, () => seriesSpec("GW added", (c) => c.physical.addedGw, (i, v) => S.setBuildGw(state.session, i, v), [], 0.1));
    editor(build.extra, () => state.valued.yours.physical.addedGw, (i, v) => apply(S.setBuildGw(state.session, i, v)), 0, 30, 0.1);

    const rent = card("Terrestrial compute", "Rental spot price");
    rent.note.textContent = "Millions of dollars per megawatt per month. v11 stores the same path as billions of dollars per gigawatt-year (multiply by 12). The diamond is the new-contract figure in the dataset, converted. Goldman’s spot card is not a model input.";
    charts.rent = Charts.bars(rent.host, rentSpec);
    editor(rent.extra, () => state.valued.yours.physical.rent.map((value) => value / 12), (i, v) => apply(S.setRentYear(state.session, i, v * 12)), 0, 15, 0.1);

    const orb = card("Orbital data centres", "Start year, megawatts per flight, capex per gigawatt");
    orb.note.textContent = "Capex per gigawatt starts as terrestrial build cost plus launch cost. Dragging it overrides that formula for your scenario only. The base case still comes online in 2030.";
    const orbSliders = document.createElement("div");
    orbSliders.className = "sliders";
    slider(orbSliders, "First year online", 2026, 2035, 1, () => state.session.custom.orbital.firstYear, (value) => apply(S.setScalarCase(state.session, "orbital", "firstYear", value)));
    slider(orbSliders, "Demand cap starts", 2026, 2035, 1, () => state.session.custom.colossus.capFrom, (value) => apply(S.setScalarCase(state.session, "colossus", "capFrom", value)));
    orb.extra.appendChild(orbSliders);
    const mwHost = document.createElement("div");
    const capexHost = document.createElement("div");
    orb.host.append(mwHost, capexHost);
    charts.mw = Charts.bars(mwHost, () => inputBand("MW per flight", "orbital", "mwPerFlight", marks("odc-mw"), 1));
    charts.capex = Charts.bars(capexHost, () => seriesSpec("Orbital capex per GW", (c) => c.physical.odcCost, (i, v) => S.setOdcCapex(state.session, i, v), [], 0.5));
    editor(orb.extra, () => state.session.custom.orbital.mwPerFlight, (i, v) => apply(S.setSeries(state.session, "orbital", "mwPerFlight", i, v, 0)), 0, 80, 1);

    const cursor = card("Cursor / Grok", "Internal monetisation per gigawatt-year");
    cursor.note.id = "cursor-note";
    charts.cursor = Charts.bars(cursor.host, () => inputBand("Internal $B per GW-year", "colossus", "internalPerGw", [], 0.5));
    editor(cursor.extra, () => state.session.custom.colossus.internalPerGw, (i, v) => apply(S.setSeries(state.session, "colossus", "internalPerGw", i, v, 0)), 0, 80, 0.5);

    const digital = card("x.com and X Money", "Revenue you add on top of v11");
    digital.note.innerHTML = "v11 has no X Money revenue line, and this port does not carry x.com advertising as its own driver. Both series start at zero, so the default fair value is unchanged. A figure you type is <span class='assumption'>your assumption</span>. Margin on that revenue is an assumption too, default 50%.";
    const xHost = document.createElement("div");
    const mHost = document.createElement("div");
    digital.host.append(xHost, mHost);
    charts.xcom = Charts.bars(xHost, () => extraSpec("x.com revenue, $B", "xcom"));
    charts.xmoney = Charts.bars(mHost, () => extraSpec("X Money revenue, $B", "xmoney"));
    const margin = document.createElement("div");
    margin.className = "sliders";
    slider(margin, "EBITDA margin on x.com and X Money (assumption)", 0, 0.9, 0.01, () => state.session.extras.margin, (value) => apply(S.setExtraMargin(state.session, value)));
    digital.extra.appendChild(margin);

    const fin = card("Capex and financing", "Discount rate, shares, cash and debt");
    fin.note.id = "fin-note";
    const finGrid = document.createElement("div");
    finGrid.className = "sliders";
    const V = () => state.session.model.valuation;
    const patch = (key) => state.session.valuation[key];
    slider(finGrid, "WACC", 0.06, 0.16, 0.005, () => (patch("wacc") == null ? V().wacc : patch("wacc")), (value) => apply(S.setValuation(state.session, "wacc", value)));
    slider(finGrid, "Terminal growth", 0, 0.06, 0.005, () => (patch("terminalGrowth") == null ? V().terminalGrowth : patch("terminalGrowth")), (value) => apply(S.setValuation(state.session, "terminalGrowth", value)));
    slider(finGrid, "Diluted shares (millions)", 10000, 16000, 1, () => (patch("sharesM") == null ? V().sharesM : patch("sharesM")), (value) => apply(S.setValuation(state.session, "sharesM", value)));
    slider(finGrid, "Cash, $B", 0, 150, 0.1, () => (patch("cash") == null ? V().cash : patch("cash")), (value) => apply(S.setValuation(state.session, "cash", value)));
    slider(finGrid, "Debt, $B", 0, 120, 0.1, () => (patch("debt") == null ? V().debt : patch("debt")), (value) => apply(S.setValuation(state.session, "debt", value)));
    slider(finGrid, "Coupon on existing debt", 0, 0.12, 0.001, () => (patch("rateExisting") == null ? V().rateExisting : patch("rateExisting")), (value) => apply(S.setValuation(state.session, "rateExisting", value)));
    slider(finGrid, "Interest rate on new debt", 0, 0.15, 0.001, () => (patch("rateNew") == null ? V().rateNew : patch("rateNew")), (value) => apply(S.setValuation(state.session, "rateNew", value)));
    slider(finGrid, "Cellular and M&A provision, $B per year 2027–30", 0, 100, 1, () => (patch("cellularProvision") == null ? V().cellularProvision : patch("cellularProvision")), (value) => apply(S.setValuation(state.session, "cellularProvision", value)));
    fin.extra.appendChild(finGrid);

    buildSide();
  }

  function inputBand(label, group, key, actuals, step) {
    const model = state.session.model.cases;
    const row = (name) => model[name][group][key];
    return {
      label,
      years: YEARS,
      values: state.session.custom[group][key],
      mid: row("base"),
      band: {
        low: row("base").map((value, i) => Math.min(row("bear")[i], value, row("bull")[i])),
        high: row("base").map((value, i) => Math.max(row("bear")[i], value, row("bull")[i])),
      },
      actuals: actuals || [],
      min: 0,
      step,
      onChange: (index, value) => apply(S.setSeries(state.session, group, key, index, value, 0)),
    };
  }

  function seriesSpec(label, pick, set, actuals, step) {
    const yours = state.valued.yours;
    const envelope = bandOf(pick);
    return {
      label,
      years: YEARS,
      values: pick(yours),
      mid: envelope.mid,
      band: { low: envelope.low, high: envelope.high },
      actuals: actuals || [],
      min: 0,
      step,
      onChange: (index, value) => apply(set(index, value)),
    };
  }

  function usersSpec() {
    const subs = state.valued.yours.physical.subs;
    const series = [{ id: "consumer", values: subs, fill: FILLS.consumer }];
    S.SEGMENTS.forEach((name) => {
      const row = state.session.segments.users[name] || YEARS.map(() => 0);
      series.push({ id: name, values: row, fill: FILLS[name] });
    });
    return {
      label: "Starlink users",
      years: YEARS,
      series,
      active: state.segment,
      actuals: state.segment === "consumer" ? marks("starlink-users") : [],
      min: 0,
      step: 0.1,
      onSelectYear: (year) => { state.year = year; paint(); },
      onChange: (index, value) => {
        state.year = YEARS[index];
        if (state.segment === "consumer") apply(S.setConsumerYearEnd(state.session, index, value));
        else apply(S.setSegmentUsers(state.session, state.segment, index, value));
      },
    };
  }

  function segmentUsers(name) {
    if (name === "consumer") return state.valued.yours.physical.subs;
    return state.session.segments.users[name] || YEARS.map(() => 0);
  }

  function arpuSeries(name) {
    if (name === "consumer") return state.session.custom.starlink.arpu;
    const row = state.session.segments.arpu[name];
    if (!row) return YEARS.map(() => 0);
    return row.map((value) => (value == null ? 0 : value));
  }

  function arpuSpec() {
    const values = arpuSeries(state.segment);
    const base = state.session.model.cases.base.starlink.arpu;
    return {
      label: "ARPU",
      years: YEARS,
      values,
      mid: state.segment === "consumer" ? base : null,
      actuals: state.segment === "consumer" ? marks("starlink-arpu") : [],
      min: 0,
      step: 1,
      onChange: (index, value) => {
        if (state.segment === "consumer") apply(S.setSeries(state.session, "starlink", "arpu", index, value, 0));
        else apply(S.setSegmentArpu(state.session, state.segment, index, value, "assumption"));
      },
    };
  }

  function rentSpec() {
    const envelope = bandOf((c) => c.physical.rent.map((value) => value / 12));
    return {
      label: "Rent, $M per MW-month",
      years: YEARS,
      values: state.valued.yours.physical.rent.map((value) => value / 12),
      mid: envelope.mid,
      band: { low: envelope.low, high: envelope.high },
      actuals: marks("rent"),
      min: 0,
      step: 0.1,
      onChange: (index, value) => apply(S.setRentYear(state.session, index, value * 12)),
    };
  }

  function revenueSpec() {
    const d = state.valued.yours.detail;
    return {
      label: "Revenue",
      years: YEARS,
      series: [
        { id: "compute", values: d.colRev, fill: "#E92C2C" },
        { id: "orbital", values: d.odcRev, fill: "#ffffff" },
        { id: "starlink", values: d.connRev, fill: "rgba(255,255,255,0.55)" },
        { id: "launch", values: d.spaceRev, fill: "rgba(255,255,255,0.28)" },
      ],
      active: "compute",
      min: 0,
    };
  }

  function ufcfSpec() {
    const envelope = bandOf((c) => c.ufcf);
    return {
      label: "UFCF",
      years: YEARS,
      values: state.valued.yours.ufcf,
      mid: envelope.mid,
      band: { low: envelope.low, high: envelope.high },
      min: Math.min(0, ...state.valued.yours.ufcf, ...envelope.low),
      step: 1,
    };
  }

  function sotpSpec() {
    const keys = [
      ["colossus", "Terr."],
      ["orbital", "Orbit"],
      ["starlink", "Link"],
      ["launch", "Launch"],
    ];
    if (Math.abs(state.valued.yours.segments.digital.ev) > 0.5) keys.push(["digital", "X"]);
    const cases = state.valued.preset.cases;
    return {
      categories: keys.map((entry) => ({ label: entry[1], tick: entry[1] })),
      series: [
        { id: "bear", fill: "rgba(255,255,255,0.28)", values: keys.map((entry) => cases.bear.segments[entry[0]].ev) },
        { id: "base", fill: "rgba(255,255,255,0.7)", values: keys.map((entry) => cases.base.segments[entry[0]].ev) },
        { id: "yours", fill: "#E92C2C", values: keys.map((entry) => state.valued.yours.segments[entry[0]].ev) },
        { id: "bull", fill: "#ffffff", values: keys.map((entry) => cases.bull.segments[entry[0]].ev) },
      ],
    };
  }

  function extraSpec(label, key) {
    return {
      label,
      years: YEARS,
      values: state.session.extras[key],
      min: 0,
      step: 0.1,
      onChange: (index, value) => apply(S.setExtraYear(state.session, key, index, value)),
    };
  }

  function segmentRevenue(name, index) {
    const detail = state.valued.yours.detail;
    if (name === "consumer") return detail.consumerRev[index];
    const users = state.session.segments.users[name];
    const arpu = state.session.segments.arpu[name];
    if (users && arpu && arpu[index] != null) return users[index] * arpu[index] * 12 / 1000;
    return detail.ent[index] * state.session.segments.shares[name];
  }

  function paintDonut() {
    const index = Math.max(0, YEARS.indexOf(state.year));
    const slices = Object.keys(NAMES).map((name) => ({
      label: NAMES[name],
      fill: FILLS[name],
      value: state.mix === "users"
        ? (name === "consumer" ? state.valued.yours.physical.subs[index] : ((state.session.segments.users[name] || [])[index] || 0))
        : segmentRevenue(name, index),
    }));
    Charts.donut(document.getElementById("donut"), {
      label: state.year + " " + state.mix,
      slices,
      format: (value) => state.mix === "users" ? value.toFixed(1) + "M" : billions(value),
    });
    const note = document.getElementById("donut-note");
    note.textContent = state.year + " · " + (state.mix === "users"
      ? "Users. Undisclosed segments stay at zero until you drag them."
      : "Revenue. Enterprise slices use the assumption split until that segment has users and an ARPU.");
  }

  function paint() {
    const yours = state.valued.yours;
    const base = state.valued.preset.cases.base;
    const bear = state.valued.preset.cases.bear;
    const bull = state.valued.preset.cases.bull;
    document.getElementById("fv-num").innerHTML = money(yours.fairValue) + "<small>/sh</small>";
    const delta = yours.fairValue - base.fairValue;
    const price = priceMark();
    const versus = Math.abs(delta) < 0.005 ? "matches the Dialectic base" : "vs base " + (delta > 0 ? "+" : "−") + "$" + Math.abs(delta).toFixed(2);
    document.getElementById("fv-delta").textContent = "Equity " + billions(yours.equity) + " · EV " + billions(yours.evBlend)
      + " · " + versus
      + (price ? " · SPCX " + money(price.value) + " in the dataset" : "");
    document.querySelector("[data-case='bear'] strong").textContent = money(bear.fairValue);
    document.querySelector("[data-case='base'] strong").textContent = money(base.fairValue);
    document.querySelector("[data-case='yours'] strong").textContent = money(yours.fairValue);
    document.querySelector("[data-case='bull'] strong").textContent = money(bull.fairValue);
    document.querySelectorAll("#segment-legend button").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.segment === state.segment ? "true" : "false");
    });
    document.querySelectorAll(".mode-btn").forEach((button) => {
      button.setAttribute("aria-pressed", button.dataset.mix === state.mix ? "true" : "false");
    });
    const arpuNote = document.getElementById("arpu-note");
    if (state.segment === "consumer") {
      arpuNote.textContent = "Consumer ARPU, dollars per month, held flat at $69 in v11. A 1.178 uplift is applied inside consumer revenue and is not on this axis. The diamond is the Q3 actual.";
    } else {
      arpuNote.innerHTML = NAMES[state.segment] + " ARPU is not disclosed. Dragging a year sets <span class='assumption'>an assumption</span>. It changes enterprise revenue only together with a user count.";
    }
    const ship = state.valued.yours.physical;
    const shipIndex = Math.max(0, YEARS.indexOf(state.year));
    document.getElementById("ship-note").textContent = "White line is the base case. In " + YEARS[shipIndex] + " your path is " + Math.round(ship.starship[shipIndex]) + " flights and the model flies " + Math.round(ship.flown[shipIndex]) + ". Flights with no payload do not add revenue. The diamond is the 2026 year-to-date count.";
    const cursorNote = document.getElementById("cursor-note");
    const cursorActual = state.marks.find((mark) => mark.chart === "cursor");
    cursorNote.textContent = "This is the v11 internal-use revenue per gigawatt, which is where Cursor and Grok sit in the workbook. It is not a subscriber chart."
      + (cursorActual ? " Dataset: Cursor annualised revenue " + cursorActual.value + " " + cursorActual.unit + " (" + cursorActual.label + ", " + cursorActual.source + ")." : "");
    const cash = state.valued.yours.netCash;
    const cashActual = state.marks.find((mark) => mark.chart === "net-cash");
    const interest = state.valued.yours.netInterest.reduce((sum, value) => sum + value, 0);
    document.getElementById("fin-note").textContent = "Net cash in this scenario is " + billions(cash) + ". v11 uses $51.02B (cash $89.86B less carrying debt $38.84B)."
      + (cashActual ? " The Q3 actual in the dataset is $" + cashActual.value.toFixed(2) + "B." : "")
      + " Debt interest over the explicit years is " + billions(interest) + ". It is charged in the financing memo and does not change unlevered fair value. No segment is allowed to go negative.";
    Object.keys(charts).forEach((key) => charts[key].redraw());
    paintDonut();
    syncs.forEach((fn) => fn());
    const who = window.SituationAuth.current();
    document.getElementById("signin").textContent = who ? who.email : "Sign in";
  }

  function priceMark() {
    return state.marks.find((mark) => mark.chart === "price" && typeof mark.value === "number");
  }

  function reportData() {
    const yours = state.valued.yours;
    const preset = state.valued.preset.cases;
    const rows = [
      ["Consumer subscribers, M", yours.physical.subs, preset.base.physical.subs],
      ["Starship flights", yours.physical.starship, preset.base.physical.starship],
      ["Falcon 9 flights", yours.physical.uses.falcon, preset.base.physical.uses.falcon],
      ["Installed GW", yours.physical.gw, preset.base.physical.gw],
      ["Rent, $B/GW-year", yours.physical.rent, preset.base.physical.rent],
      ["Revenue, $B", yours.revenue, preset.base.revenue],
    ];
    return {
      fair: yours.fairValue,
      base: preset.base.fairValue,
      bear: preset.bear.fairValue,
      bull: preset.bull.fairValue,
      equity: yours.equity,
      ev: yours.evBlend,
      netCash: yours.netCash,
      shares: yours.shares,
      wacc: yours.wacc,
      growth: yours.terminalGrowth,
      weights: S.weights(state.session),
      years: YEARS,
      rows,
      segments: ["colossus", "orbital", "starlink", "launch"].map((key) => ({
        key,
        yours: yours.segments[key].ev,
        base: preset.base.segments[key].ev,
        bear: preset.bear.segments[key].ev,
        bull: preset.bull.segments[key].ev,
      })),
    };
  }

  function buildSide() {
    const video = document.createElement("section");
    video.className = "video";
    video.id = "video";
    video.innerHTML = "<header><h2>Video</h2><span class='live-flag' id='live-flag' hidden>LIVE</span><button type='button' class='text-btn' id='video-min'>Minimise</button><button type='button' class='text-btn' id='video-close'>Close</button></header><p class='note' id='video-caption'></p><div class='frame' id='frame'></div><ol class='playlist' id='playlist'></ol>";
    const news = document.createElement("section");
    news.className = "news";
    news.innerHTML = "<header><h2>News</h2></header><p class='note'>From data/spacex/news.json. The page does not scrape X.</p><ol class='feed' id='feed'></ol>";
    side.append(video, news);
    document.getElementById("video-min").addEventListener("click", () => video.classList.toggle("minimised"));
    document.getElementById("video-close").addEventListener("click", () => {
      video.classList.toggle("closed");
      document.getElementById("video-close").textContent = video.classList.contains("closed") ? "Open" : "Close";
    });
    const list = document.getElementById("playlist");
    state.playlist.forEach((item) => {
      const li = document.createElement("li");
      const button = document.createElement("button");
      button.type = "button";
      button.innerHTML = "<span class='meta'></span>" + item.title;
      button.querySelector(".meta").textContent = (item.live ? "Live · " : "") + item.category + " · " + item.source;
      button.addEventListener("click", () => showVideo(item));
      button.dataset.id = item.id;
      li.appendChild(button);
      list.appendChild(li);
    });
    const feed = document.getElementById("feed");
    state.news.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).forEach((item) => {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      const meta = document.createElement("span");
      meta.className = "meta";
      meta.textContent = item.date + " · " + item.credibility + " · " + item.areas.join(", ");
      link.append(meta, document.createTextNode(item.headline));
      const source = document.createElement("span");
      source.className = "meta";
      source.textContent = item.source;
      li.append(link, source);
      feed.appendChild(li);
    });
    const opening = Feed.openingItem(state.playlist);
    if (opening) showVideo(opening);
  }

  function showVideo(item) {
    state.videoItem = item;
    const frame = document.getElementById("frame");
    const flag = document.getElementById("live-flag");
    flag.hidden = !item.live;
    document.getElementById("video-caption").textContent = item.title + " — " + item.source + (item.note ? ". " + item.note : "");
    if (item.youtube_id) {
      frame.innerHTML = "<iframe title='" + item.title.replace(/'/g, "") + "' src='https://www.youtube-nocookie.com/embed/" + encodeURIComponent(item.youtube_id) + "' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture' allowfullscreen></iframe>";
    } else {
      frame.innerHTML = "<div class='empty'>No live webcast is flagged. Set live to true and paste a youtube_id in data/spacex/playlist.json when a launch is up.</div>";
    }
    document.querySelectorAll("#playlist button").forEach((button) => {
      button.setAttribute("aria-current", button.dataset.id === item.id ? "true" : "false");
    });
  }

  function snapshotForSave() {
    return {
      snapshot: S.snapshot(state.session),
      fairValue: state.valued.yours.fairValue,
      company: "spacex",
    };
  }

  window.SituationRoom = {
    loadSnapshot(raw) {
      S.restore(state.session, raw);
      state.valued = S.value(state.session);
      status.textContent = "Scenario loaded.";
      paint();
    },
    snapshotForSave,
  };

  async function boot() {
    const registry = await fetch("data/companies.json").then((res) => res.json());
    const company = registry.companies.find((item) => item.id === registry.default && item.status === "live");
    const [model, assumptions, news, playlist, inputs] = await Promise.all([
      fetch(company.baseline).then((res) => res.json()),
      fetch(company.segmentAssumptions).then((res) => res.json()),
      fetch(company.news).then((res) => res.json()),
      fetch(company.playlist).then((res) => res.json()),
      fetch(company.inputs).then((res) => res.text()),
    ]);
    state.session = S.create(model, assumptions);
    state.valued = S.value(state.session);
    state.marks = window.SituationActuals.markers(inputs);
    state.news = news.items;
    state.playlist = Feed.orderPlaylist(playlist.items);
    build();
    paint();
    window.SituationAuth.mount(document.body);
  }

  boot().catch((error) => {
    status.textContent = "The model data did not load. " + error.message;
  });
})();
