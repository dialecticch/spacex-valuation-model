# Monitoring the Situation

Dialectic's SpaceX valuation, hosted at **spacex.dialectic.com**. The page you
get at `/` is the live model. The post-Q3 memorandum is
[memorandum.html](memorandum.html). Earlier editions stay at
[post-q2-2026/](post-q2-2026/) and [pre-ipo/](pre-ipo/).

Nothing here deploys itself. A pull request may produce a Vercel preview. Do
not merge, and do not promote a preview, without Ryan's explicit OK.

## What the page does

A visitor lands on Dialectic's v11 base case: bear **$211.12**, base
**$288.19**, bull **$338.91** per share. WACC 10%, terminal growth 4%,
13,811 million diluted shares, opening net cash $51.02 billion (cash $89.86
billion less carrying debt $38.84 billion). The Q3 actual in the dataset is
$50.87 billion and is shown beside that figure; it is not substituted into
the default, because the workbook uses $51.02 billion.

Physical inputs flow through `assets/model/engine.js` (a port of the 6 Nov
2026 workbook) to segment revenue, margins, unlevered free cash flow,
enterprise value and value per share. Drag a bar, or use the year sliders.
Bear, base and bull stay on the preset. Your scenario is the only one that
moves.

Rules kept from the workbook:

- Bear, base and bull stay ordered on the preset inputs.
- An edit that gives any segment a negative enterprise value is put back.
- Debt is charged interest in the financing memo. Fair value is unlevered,
  so the interest rate does not change the price per share.

`node tests/value-model.test.js` locks the presets to the workbook.
`node tests/situation.test.js` checks that the page's default is that base
case and that edits move it.

## A second company

SpaceX is the only live company. `data/companies.json` is the registry. A
later company (Tesla) is a new entry plus an engine that exposes `valueAll`,
`valueCustom`, `clone` and `YEARS`. Do not add the entry until that engine
exists. The page ignores a company whose status is not `live`.

## Run it

From the repo root, no install:

```bash
python3 -m http.server 8765
```

Open `http://127.0.0.1:8765/`.

## Files you edit

| File | What |
|---|---|
| `data/spacex/baseline.json` | v11 bear / base / bull. This is the model. |
| `data/physical-inputs/inputs.csv` | Append-only actuals. Drop in a replacement and reload. Markers are derived in the browser. See `data/physical-inputs/README.md`. |
| `data/spacex/news.json` | The side feed. `date`, `headline`, `source`, `url`, `areas`, `credibility`. The page does not scrape X. |
| `data/spacex/playlist.json` | Video panel. Set `live` to `true` and paste a `youtube_id` while a launch is streaming; that item opens first. Otherwise the order is SpaceX, analysts, explainers, podcasts. |
| `data/spacex/segment-assumptions.json` | Labelled split of enterprise and government revenue. Not a reported mix. |

## Sign-in and saved scenarios

Scenarios always save in the browser (`localStorage`). Sign-in is an email
code. Copy `.env.example` to `.env` on the host. Do not commit `.env`.

| Variable | Required | What |
|---|---|---|
| `AUTH_SECRET` | Before you turn off preview codes | Signs the session token. A long random string. |
| `RESEND_API_KEY` | To email the code | [Resend](https://resend.com) API key. |
| `AUTH_FROM_EMAIL` | With the key | A sender on a domain you have verified at Resend. |
| `UPSTASH_REDIS_REST_URL` | To sync across devices | Upstash Redis REST URL. |
| `UPSTASH_REDIS_REST_TOKEN` | With the URL | Upstash REST token. |

With `RESEND_API_KEY` unset, the API (and the static preview) shows the
code on screen. That is intentional for the preview and is not a production
login. With the Upstash pair unset, scenarios stay on the device that saved
them. The Vercel functions are `api/auth/request.js`, `api/auth/verify.js`
and `api/scenarios.js`.

## Workbook

`data/model/Dialectic-SpaceX_Valuation_Model.xlsx` is the source workbook.
The engine reproduces its fair values; it does not read the xlsx at runtime.
