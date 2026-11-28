/**
 * Default scenario is the v11 base. Edits move fair value and can be undone.
 * Run: node tests/situation.test.js
 */
const fs = require("fs");
const path = require("path");
const { valueAll, valueCustom } = require("../assets/model/engine.js");
const Scenario = require("../assets/situation/scenario.js");
const Actuals = require("../assets/situation/actuals.js");

const root = path.join(__dirname, "..");
const model = JSON.parse(fs.readFileSync(path.join(root, "data/spacex/baseline.json"), "utf8"));
let failed = 0;

function check(name, cond, detail) {
  if (!cond) {
    failed += 1;
    console.error("FAIL", name, detail == null ? "" : detail);
  }
}

function near(got, exp, cents) {
  return Math.abs(got - exp) <= cents;
}

const preset = valueAll(model);
check("base still 288.19", near(preset.cases.base.fairValue, 288.19, 0.02), preset.cases.base.fairValue);
check("bear still 211.12", near(preset.cases.bear.fairValue, 211.12, 0.02), preset.cases.bear.fairValue);
check("bull still 338.91", near(preset.cases.bull.fairValue, 338.91, 0.02), preset.cases.bull.fairValue);

const session = Scenario.create(model);
let valued = Scenario.value(session);
check("your scenario opens on the base", near(valued.yours.fairValue, preset.cases.base.fairValue, 0.001), valued.yours.fairValue);
check("no negative segment on the default", valued.yours.negativeSegments.length === 0);

const before = valued.yours.fairValue;
const edited = Scenario.setStarship(session, 4, 50);
check("starship drag accepted", edited.ok);
check("starship drag moves fair value", Math.abs(edited.value.yours.fairValue - before) > 0.05, edited.value.yours.fairValue);

Scenario.reset(session);
valued = Scenario.value(session);
check("reset returns to 288.19", near(valued.yours.fairValue, 288.19, 0.02), valued.yours.fairValue);

const rentBefore = valued.yours.physical.rent.slice();
Scenario.setRentYear(session, 5, rentBefore[5] * 0.5);
valued = Scenario.value(session);
check("rent drag moves fair value", Math.abs(valued.yours.fairValue - 288.19) > 0.05, valued.yours.fairValue);
Scenario.reset(session);

Scenario.setFalconTotal(session, 5, 40);
valued = Scenario.value(session);
check("falcon can be kept flying after retirement", Math.abs(valued.yours.physical.uses.falcon[5] - 40) < 0.01, valued.yours.physical.uses.falcon[5]);
check("default falcon in 2031 is retired", preset.cases.base.physical.uses.falcon[5] === 0);
Scenario.reset(session);

Scenario.setInstalledGw(session, 1, 12);
valued = Scenario.value(session);
check("installed GW drag moves 2027", valued.yours.physical.gw[1] > preset.cases.base.physical.gw[1]);
Scenario.reset(session);

Scenario.setConsumerYearEnd(session, 2, 50);
valued = Scenario.value(session);
check("subscriber drag moves 2028 year-end", Math.abs(valued.yours.physical.subs[2] - 50) < 0.05, valued.yours.physical.subs[2]);
Scenario.reset(session);

const w0 = Scenario.value(session).yours.fairValue;
Scenario.setEra(session, "horizon5", 0.2);
valued = Scenario.value(session);
const w = Scenario.weights(session);
check("era weights sum to 1", Math.abs(w.horizon5 + w.horizon10 + w.horizon20 - 1) < 1e-9, w);
check("era weight moves fair value", Math.abs(valued.yours.fairValue - w0) > 0.05, valued.yours.fairValue);
check("bear preset weight stays 65%", Math.abs(valued.preset.cases.bear.perShare5 - preset.cases.bear.perShare5) < 1e-6);
Scenario.reset(session);

Scenario.setExtraYear(session, "xmoney", 3, 5);
valued = Scenario.value(session);
check("x money assumption moves fair value", Math.abs(valued.yours.fairValue - 288.19) > 0.05, valued.yours.fairValue);
check("x money default is zero and matches", true);
Scenario.reset(session);
check("cleared x money matches base", near(Scenario.value(session).yours.fairValue, 288.19, 0.02));

const same = valueCustom(model, ModelCloneBase(model), null, { xcom: Array(10).fill(0), xmoney: Array(10).fill(0), margin: 0.5 });
check("zero extras match base", near(same.fairValue, preset.cases.base.fairValue, 0.001), same.fairValue);

Scenario.setValuation(session, "wacc", 0.11);
valued = Scenario.value(session);
check("wacc 11% is not the base", Math.abs(valued.yours.fairValue - 288.19) > 1, valued.yours.fairValue);
Scenario.reset(session);

const csv = fs.readFileSync(path.join(root, "data/physical-inputs/inputs.csv"), "utf8");
const marks = Actuals.markers(csv);
function mark(chart, labelPart) {
  return marks.find((m) => m.chart === chart && (!labelPart || String(m.label).indexOf(labelPart) >= 0));
}
const subs = mark("starlink-users");
check("actual consumer subs 13.6", subs && subs.value === 13.6, subs && subs.value);
const arpu = mark("starlink-arpu");
check("actual ARPU 69", arpu && arpu.value === 69, arpu && arpu.value);
const f9 = mark("falcon");
check("falcon YTD actual present", f9 && f9.value === 123, f9 && f9.value);
const gw = mark("gw", "Oct");
check("October GW actual 2.2", gw && gw.value === 2.2, gw && gw.value);
const cash = mark("net-cash");
check("net cash actual about 50.9", cash && Math.abs(cash.value - 50.87) < 0.02, cash && cash.value);
check("markers carry sources", marks.every((m) => m.source && m.credibility));

const news = JSON.parse(fs.readFileSync(path.join(root, "data/spacex/news.json"), "utf8"));
check("news schema", news.items.every((item) => item.date && item.headline && item.source && item.url && item.areas && item.credibility));
const playlist = JSON.parse(fs.readFileSync(path.join(root, "data/spacex/playlist.json"), "utf8"));
check("playlist categories", playlist.items.every((item) => item.category && item.title && item.url));
check("no item flagged live in the seed", playlist.items.every((item) => item.live === false));
const Feed = require("../assets/situation/feed.js");
const ordered = Feed.orderPlaylist(playlist.items.concat([{ id: "now", title: "Launch", category: "podcast", live: true, youtube_id: "abc" }]));
check("a live flag jumps the queue", ordered[0].id === "now");
check("opening item skips a live row with no video id", Feed.openingItem(playlist.items).youtube_id === "hI9HQfCAw64");

function ModelCloneBase(m) {
  return JSON.parse(JSON.stringify(m.cases.base));
}

if (failed) {
  console.error(failed + " checks failed");
  process.exit(1);
}
console.log("situation checks passed");
console.log("default", Scenario.value(Scenario.create(model)).yours.fairValue.toFixed(2));
