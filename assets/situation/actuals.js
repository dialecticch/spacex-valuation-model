/**
 * Latest actuals from data/physical-inputs/inputs.csv.
 * Drop in a new inputs.csv (same columns) and reload. Superseded rows drop out.
 * Nothing here invents a value: a missing metric stays missing.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.SituationActuals = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  function parseCsv(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (quoted) {
        if (ch === '"') {
          if (text[i + 1] === '"') {
            cell += '"';
            i += 1;
          } else quoted = false;
        } else cell += ch;
      } else if (ch === '"') quoted = true;
      else if (ch === ",") {
        row.push(cell);
        cell = "";
      } else if (ch === "\n") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
      } else if (ch !== "\r") cell += ch;
    }
    if (cell.length || row.length) {
      row.push(cell);
      rows.push(row);
    }
    if (!rows.length) return [];
    const header = rows[0];
    return rows.slice(1).filter((r) => r.length > 1 && r.some((c) => c !== "")).map((r) => {
      const obj = {};
      header.forEach((key, i) => {
        obj[key] = r[i] == null ? "" : r[i];
      });
      return obj;
    });
  }

  function latest(rows) {
    const replaced = {};
    rows.forEach((row) => {
      if (row.supersedes) replaced[row.supersedes] = true;
    });
    const best = {};
    rows.forEach((row) => {
      if (!row.row_id || replaced[row.row_id]) return;
      const key = [row.business_unit, row.metric, row.period, row.type].join("|");
      const prev = best[key];
      if (!prev || String(row.as_of_date) > String(prev.as_of_date)) best[key] = row;
    });
    return Object.keys(best).map((key) => best[key]);
  }

  function numberOf(row) {
    if (!row) return null;
    if (row.value !== "" && row.value != null && !isNaN(+row.value)) return +row.value;
    if (row.low !== "" && row.high !== "" && !isNaN(+row.low) && !isNaN(+row.high)) {
      return { low: +row.low, high: +row.high };
    }
    return null;
  }

  function find(rows, metric, period, type) {
    const hit = rows.find((row) => row.metric === metric && row.period === period && (!type || row.type === type));
    return hit || null;
  }

  /**
   * Markers the charts know how to draw. Each one cites the row it came from.
   * year is the model column the marker sits on, which is not always the same
   * period (a Q3 actual sits on the 2026 column and is labelled as such).
   */
  const SPECS = [
    { chart: "starlink-users", metric: "consumer_subscribers", period: "Q3-26", type: "actual", year: 2026, label: "Q3-26 actual" },
    { chart: "starlink-arpu", metric: "consumer_arpu", period: "Q3-26", type: "actual", year: 2026, label: "Q3-26 actual" },
    { chart: "falcon", metric: "falcon9_launches_ytd", period: "2026", type: "actual", year: 2026, label: "2026 YTD actual" },
    { chart: "starship", metric: "starship_launches_ytd", period: "2026", type: "actual", year: 2026, label: "2026 YTD actual" },
    { chart: "gw", metric: "installed_compute_gw", period: "Q3-26", type: "actual", year: 2026, label: "Q3-26 actual" },
    { chart: "gw", metric: "installed_compute_gw", period: "Oct-26", type: "actual", year: 2026, label: "Oct-26 actual" },
    { chart: "rent", metric: "external_rent_per_gw_yr", period: "new-contracts", year: 2027, label: "New-contract figure" },
    { chart: "odc-mw", metric: "mw_per_starship_flight", period: "2028", year: 2028, label: "2028 estimate" },
    { chart: "net-cash", metric: "net_cash", period: "Q3-26", type: "actual", label: "Q3-26 actual" },
    { chart: "price", metric: "spcx_close", period: "2026-11-25", type: "actual", label: "Close 25 Nov 2026" },
    { chart: "cursor", metric: "cursor_annualized_revenue", period: "2026", type: "actual", label: "2026 actual" },
    { chart: "xcom", metric: "advertising_revenue", period: "Q3-26", type: "actual", label: "Q3-26 actual, $M" },
  ];

  function markers(csvText) {
    const rows = latest(parseCsv(csvText));
    return SPECS.map((spec) => {
      const row = find(rows, spec.metric, spec.period, spec.type);
      const value = numberOf(row);
      if (value == null || !row) return null;
      return {
        chart: spec.chart,
        year: spec.year,
        label: spec.label,
        value: typeof value === "number" ? value : value,
        unit: row.unit,
        asOf: row.as_of_date,
        source: row.source_name,
        url: row.source_url,
        credibility: row.credibility,
        type: row.type,
        metric: row.metric,
        period: row.period,
      };
    }).filter(Boolean);
  }

  return { parseCsv, latest, markers, numberOf };
});
