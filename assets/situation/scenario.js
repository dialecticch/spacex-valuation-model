/**
 * Editable SpaceX scenario on top of the v11 engine.
 *
 * The preset bear / base / bull cases are never overwritten. "Your scenario"
 * starts as a clone of the base case, so the first paint is the Dialectic
 * prediction. Tesla (or another company) would supply its own engine with
 * valueAll, valueCustom, clone and YEARS; this file is the SpaceX adapter.
 */
(function (root, factory) {
  const model = typeof module === "object" && module.exports
    ? require("../model/engine.js")
    : root.SpaceXModel;
  const api = factory(model);
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.SituationScenario = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function (Model) {
  const YEARS = Model.YEARS;
  const SEGMENTS = ["business", "government", "maritime", "aviation"];

  function zeros() {
    return YEARS.map(() => 0);
  }

  function clamp(v, lo, hi) {
    return Math.min(hi, Math.max(lo, v));
  }

  function num(v, d) {
    const n = +v;
    return Number.isFinite(n) ? n : d;
  }

  function defaultAssumptions() {
    return {
      note: "Enterprise, government, maritime and aviation subscriber counts are not disclosed. Shares allocate modeled enterprise and government revenue in the pie. They do not change fair value until a segment's users and ARPU are both set.",
      shares: { business: 0.25, government: 0.25, maritime: 0.25, aviation: 0.25 },
      shareBasis: "assumption",
    };
  }

  function blankSegments(assumptions) {
    const shares = Object.assign({ business: 0.25, government: 0.25, maritime: 0.25, aviation: 0.25 }, assumptions && assumptions.shares);
    const users = {};
    const arpu = {};
    const arpuBasis = {};
    SEGMENTS.forEach((name) => {
      users[name] = null;
      arpu[name] = null;
      arpuBasis[name] = null;
    });
    return { shares, users, arpu, arpuBasis };
  }

  function create(model, assumptions) {
    return {
      model,
      custom: Model.clone(model.cases.base),
      valuation: {},
      extras: { xcom: zeros(), xmoney: zeros(), margin: 0.5, marginBasis: "assumption" },
      segments: blankSegments(assumptions || defaultAssumptions()),
      assumptions: assumptions || defaultAssumptions(),
    };
  }

  function weights(session) {
    const V = session.model.valuation;
    const patch = session.valuation;
    return {
      horizon5: num(patch.horizon5, V.horizon5),
      horizon10: num(patch.horizon10, V.horizon10),
      horizon20: num(patch.horizon20, V.horizon20),
    };
  }

  function enterpriseGrowthPath(sl, constants) {
    const ent = new Array(10);
    const g = sl.enterpriseGrowth || [];
    ent[0] = num(sl.enterpriseQ4_26, 0);
    ent[1] = num(constants.enterpriseQ3Quarterly, 2.127) * 4 * (1 + num(g[1], 0));
    for (let i = 2; i < 10; i++) ent[i] = ent[i - 1] * (1 + num(g[i], 0));
    return ent;
  }

  function applySegmentRevenue(session) {
    const sl = session.custom.starlink;
    const physical = SEGMENTS.filter((name) => session.segments.users[name] && session.segments.arpu[name] != null);
    if (!physical.length) {
      delete sl.enterpriseRevenue;
      return;
    }
    const grown = enterpriseGrowthPath(sl, session.model.constants);
    const shares = session.segments.shares;
    const out = new Array(10);
    for (let i = 0; i < 10; i++) {
      let total = 0;
      SEGMENTS.forEach((name) => {
        if (physical.indexOf(name) >= 0) {
          const users = num(session.segments.users[name][i], 0);
          const arpu = num(session.segments.arpu[name][i], 0);
          total += (users * arpu * 12) / 1000;
        } else {
          total += grown[i] * num(shares[name], 0);
        }
      });
      out[i] = total;
    }
    sl.enterpriseRevenue = out;
  }

  function value(session) {
    applySegmentRevenue(session);
    const preset = Model.valueAll(session.model);
    const yours = Model.valueCustom(session.model, session.custom, session.valuation, session.extras);
    return { preset, yours, years: YEARS.slice() };
  }

  function snapshot(session) {
    return JSON.stringify({
      custom: session.custom,
      valuation: session.valuation,
      extras: session.extras,
      segments: session.segments,
    });
  }

  function restore(session, raw) {
    const data = JSON.parse(raw);
    session.custom = data.custom;
    session.valuation = data.valuation;
    session.extras = data.extras;
    session.segments = data.segments;
  }

  /**
   * Apply a mutation. If it gives any segment a negative enterprise value,
   * or WACC no longer exceeds terminal growth, put the previous inputs back.
   */
  function edit(session, mutate) {
    const snap = snapshot(session);
    mutate();
    const out = value(session);
    if (out.yours.invalid || (out.yours.negativeSegments && out.yours.negativeSegments.length)) {
      restore(session, snap);
      return { ok: false, reason: out.yours.invalid ? "wacc" : "negative", value: value(session) };
    }
    return { ok: true, value: out };
  }

  function shiftFrom(arr, index, next) {
    const delta = next - num(arr[index], 0);
    for (let j = index; j < arr.length; j++) arr[j] = num(arr[j], 0) + delta;
  }

  function setStarship(session, index, flights) {
    return edit(session, () => {
      session.custom.launch.starshipFlights[index] = Math.max(0, flights);
    });
  }

  function setFalconTotal(session, index, total) {
    return edit(session, () => {
      const launch = session.custom.launch;
      total = Math.max(0, total);
      const customer = num(launch.falconCustomer[index], 0);
      const starlink = num(launch.falconStarlink[index], 0);
      const sum = customer + starlink;
      if (sum <= 0) {
        launch.falconCustomer[index] = total;
        launch.falconStarlink[index] = 0;
      } else {
        launch.falconCustomer[index] = total * customer / sum;
        launch.falconStarlink[index] = total * starlink / sum;
      }
    });
  }

  function setConsumerYearEnd(session, index, level) {
    return edit(session, () => {
      const open = num(session.model.constants.consumerOpeningM, 13.6);
      const adds = session.custom.starlink.netAdds;
      const ye = [];
      let s = open;
      for (let i = 0; i < 10; i++) {
        s += num(adds[i], 0);
        ye.push(s);
      }
      level = Math.max(0, level);
      const prev = index === 0 ? open : ye[index - 1];
      const nextAdds = level - prev;
      const delta = nextAdds - num(adds[index], 0);
      for (let j = index; j < 10; j++) adds[j] = num(adds[j], 0) + (j === index ? delta : 0);
      // Keep later net adds, so later year-end levels move with this one.
      // The delta above only touches this year's adds. Later year-end levels
      // follow because they are a running sum. Nothing else to shift.
    });
  }

  function materializeRent(session) {
    const col = session.custom.colossus;
    if (Array.isArray(col.rentOverride) && col.rentOverride.some((v) => v != null && v !== "")) return;
    const priced = Model.valueCustom(session.model, session.custom, session.valuation, session.extras);
    col.rentOverride = priced.physical.rent.slice();
  }

  function setRentYear(session, index, billionPerGwYear) {
    return edit(session, () => {
      materializeRent(session);
      session.custom.colossus.rentOverride[index] = Math.max(0, billionPerGwYear);
    });
  }

  function setInstalledGw(session, index, gw) {
    return edit(session, () => {
      const col = session.custom.colossus;
      gw = Math.max(0, gw);
      shiftFrom(col.yeGw, index, gw);
      if (index === 0) col.q4AvgGw = (num(col.sep26Gw, 1.7) + col.yeGw[0]) / 2;
      if (index === 1 && Array.isArray(col.q2027)) {
        const last = num(col.q2027[3], 0);
        const target = col.yeGw[1];
        if (last > 0) {
          const scale = target / last;
          for (let k = 0; k < 4; k++) col.q2027[k] = num(col.q2027[k], 0) * scale;
        } else {
          col.q2027[3] = target;
        }
      }
    });
  }

  function setBuildGw(session, index, build) {
    return edit(session, () => {
      const col = session.custom.colossus;
      const prev = index === 0 ? num(col.sep26Gw, 1.7) : num(col.yeGw[index - 1], 0);
      const next = Math.max(0, prev + build);
      shiftFrom(col.yeGw, index, next);
      if (index === 0) col.q4AvgGw = (num(col.sep26Gw, 1.7) + col.yeGw[0]) / 2;
      if (index === 1 && Array.isArray(col.q2027)) {
        const last = num(col.q2027[3], 0);
        if (last > 0) {
          const scale = col.yeGw[1] / last;
          for (let k = 0; k < 4; k++) col.q2027[k] = num(col.q2027[k], 0) * scale;
        }
      }
    });
  }

  function setSeries(session, group, key, index, value, floor) {
    return edit(session, () => {
      session.custom[group][key][index] = Math.max(floor == null ? -Infinity : floor, value);
    });
  }

  function setScalarCase(session, group, key, value) {
    return edit(session, () => {
      session.custom[group][key] = value;
    });
  }

  function setValuation(session, key, value) {
    return edit(session, () => {
      session.valuation[key] = value;
    });
  }

  function setEraCut(session, cut, position) {
    return edit(session, () => {
      const cur = weights(session);
      position = clamp(position, 0, 1);
      if (cut === 1) {
        const rest = 1 - position;
        const other = cur.horizon10 + cur.horizon20 || 1;
        session.valuation.horizon5 = position;
        session.valuation.horizon10 = rest * cur.horizon10 / other;
        session.valuation.horizon20 = rest * cur.horizon20 / other;
      } else {
        const left = clamp(cur.horizon5, 0, 1);
        const right = clamp(position, left, 1);
        session.valuation.horizon5 = left;
        session.valuation.horizon10 = right - left;
        session.valuation.horizon20 = 1 - right;
      }
    });
  }

  function setEra(session, key, weight) {
    return edit(session, () => {
      const keys = ["horizon5", "horizon10", "horizon20"];
      const cur = weights(session);
      weight = clamp(weight, 0, 1);
      const others = keys.filter((k) => k !== key);
      const rest = 1 - weight;
      const otherSum = others.reduce((sum, k) => sum + cur[k], 0) || 1;
      const next = {};
      next[key] = weight;
      others.forEach((k) => {
        next[k] = rest * (cur[k] / otherSum);
      });
      keys.forEach((k) => {
        session.valuation[k] = next[k];
      });
    });
  }

  function setExtraYear(session, key, index, value) {
    return edit(session, () => {
      session.extras[key][index] = Math.max(0, value);
    });
  }

  function materializeOdcCapex(session) {
    const orb = session.custom.orbital;
    if (Array.isArray(orb.capexOverride) && orb.capexOverride.some((v) => v != null && v !== "")) return;
    const priced = Model.valueCustom(session.model, session.custom, session.valuation, session.extras);
    orb.capexOverride = priced.physical.odcCost.slice();
  }

  function setOdcCapex(session, index, billionPerGw) {
    return edit(session, () => {
      materializeOdcCapex(session);
      session.custom.orbital.capexOverride[index] = Math.max(0, billionPerGw);
    });
  }

  function setExtraMargin(session, margin) {
    return edit(session, () => {
      session.extras.margin = clamp(margin, 0, 0.95);
      session.extras.marginBasis = "assumption";
    });
  }

  function setSegmentUsers(session, name, index, users) {
    return edit(session, () => {
      if (!session.segments.users[name]) session.segments.users[name] = zeros();
      session.segments.users[name][index] = Math.max(0, users);
    });
  }

  function setSegmentArpu(session, name, index, arpu, basis) {
    return edit(session, () => {
      if (!session.segments.arpu[name]) session.segments.arpu[name] = YEARS.map(() => null);
      const row = session.segments.arpu[name].slice();
      row[index] = Math.max(0, arpu);
      session.segments.arpu[name] = row;
      session.segments.arpuBasis[name] = basis || "assumption";
    });
  }

  function setSegmentShare(session, name, share) {
    return edit(session, () => {
      const shares = session.segments.shares;
      share = clamp(share, 0, 1);
      const others = SEGMENTS.filter((k) => k !== name);
      const rest = 1 - share;
      const otherSum = others.reduce((sum, k) => sum + num(shares[k], 0), 0) || 1;
      shares[name] = share;
      others.forEach((k) => {
        shares[k] = rest * num(shares[k], 0) / otherSum;
      });
    });
  }

  function consumerYearEnd(session, valued) {
    return valued.yours.physical.subs.slice();
  }

  function reset(session, assumptions) {
    const fresh = create(session.model, assumptions || session.assumptions);
    session.custom = fresh.custom;
    session.valuation = fresh.valuation;
    session.extras = fresh.extras;
    session.segments = fresh.segments;
    return value(session);
  }

  return {
    YEARS,
    SEGMENTS,
    create,
    value,
    edit,
    reset,
    weights,
    setStarship,
    setFalconTotal,
    setConsumerYearEnd,
    setRentYear,
    setInstalledGw,
    setBuildGw,
    setSeries,
    setScalarCase,
    setValuation,
    setEra,
    setEraCut,
    setOdcCapex,
    setExtraYear,
    setExtraMargin,
    setSegmentUsers,
    setSegmentArpu,
    setSegmentShare,
    consumerYearEnd,
    snapshot,
    restore,
  };
});
