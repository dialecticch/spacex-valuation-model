# SpaceX physical-inputs dataset

Purpose: feed the live model and monitoring dashboard (December build) with the physical and operating inputs of each SpaceX business unit, kept apart from v11 valuation outputs. Seeded 2026-11-27. Read-only copy of v11 values is in `v11_assumptions.csv`; the Q3 WORKING sheet is never written.

## Files

| File | What |
|---|---|
| `inputs.csv` | The dataset. Long format, append-only. Source of truth. |
| `inputs.json` | Same rows as typed JSON (regenerated from the CSV). |
| `latest.md` | Latest value per metric and period, per business unit, with the v11 comparator and gap. Regenerated. |
| `v11_assumptions.csv` | v11 bear/base/bull for each comparable (business_unit, metric, period). |
| `metric_definitions.csv` | One definition per (business_unit, metric); mirrored in the block at the bottom of this file. |
| `scripts/append_rows.py` | The way to add rows (daily sweeps). |
| `scripts/build_latest.py` | Regenerates `inputs.json`, `latest.md` and the definitions block. |
| `scripts/seed_*.py`, `v11_seed.py`, `build.py` | One-off seed of 2026-11-27. **Never re-run** (build.py refuses if `inputs.csv` exists). |

## Schema (`inputs.csv`)

| Column | Meaning |
|---|---|
| `business_unit` | One of: Starlink; Launch; Terrestrial compute (Colossus/Saturn); Orbital data centres (Starmind); Starshield/government; Capex/financing; Share count; Cursor/Grok (SI products); x.com; X Money. |
| `metric` | snake_case name; must exist in `metric_definitions.csv` (new metrics need a definition). |
| `unit` | e.g. `M`, `GW`, `$B`, `$M`, `launches`, `%` (stored as a fraction, 0.0826 = 8.26%), `date`, `text`. |
| `as_of_date` | ISO date. For actuals: the date of the measurement or period end. For guidance, estimates and assumptions: the date the statement was made. |
| `value` | Number, or text for dates/qualitative items. **Blank = not disclosed / no data** (a deliberate placeholder row; mention it in `notes`). |
| `low`, `high` | Range ends when the source gives a range. `value` may be blank when only a range exists. |
| `source_name`, `source_url` | Where the number came from (best primary link). `source_url` is blank only when the source has no public URL (say so in notes). Never fabricate URLs. |
| `credibility` | `high` = primary filing/IR/regulator, or the same figure in several outlets quoting the filing. `med` = reputable secondary or an explicit derivation from primary data. `low` = rumour, single unconfirmed report, or ambiguous definition. |
| `type` | `actual` (company-stated current/historical, or measured), `guidance` (forward-looking company/Musk statement), `analyst estimate` (third-party estimates, rumours and Dialectic calculations; calcs are marked DERIVED/CALC in notes), `Ryan assumption` (model assumptions only). |
| `warehouse_ref` | `W-###` entry in `../warehouse.md` that logged the source. Blank = found in the 27 Nov 2026 research and **not yet logged in the warehouse**. |
| `notes` | Definition caveats, conflicts between sources, derivations. |
| `period` | What the value refers to (Q3-26, YE27, 2026-11, Nov-26, a site name, a series name). Used with `metric` as the key for "latest". For guidance, the target period. |
| `row_id` | `R-00001`... assigned on append, never reused. |
| `recorded_on` | Date the row was added. |
| `supersedes` | `row_id` of the row this one replaces (blank for new facts). |

Columns up to `notes` are the specified ones; `period`, `row_id`, `recorded_on`, `supersedes` are additions.

## Append-only rules

1. Never edit or delete a row. To correct or update a value, append a new row. Put the old `row_id` in `supersedes` only when the new row replaces the same fact (same metric, period and basis; e.g. a restated figure or a corrected number). A later measurement of a time series (Q4 after Q3) is a new row and supersedes nothing.
2. `latest.md` hides superseded rows; for time-series actuals (periods like `Q3-26`, `2026-11`) it shows the newest `as_of_date`; for other groups it shows the newest row per (metric, period, type).
3. Conflicting sources: add both rows, different `credibility`, and say so in `notes`. Do not pick a winner silently.
4. Never invent a number. Unknowns are blank-value placeholder rows with a note.
5. Ryan's assumptions stay in `v11_assumptions.csv` (and as `type = Ryan assumption` rows only where the assumption is itself an input, e.g. the ~$1T plan).

## How the daily sweep appends rows

1. Write new rows to a CSV (or JSON list) with at least: `business_unit, metric, unit, as_of_date, source_name, credibility, type, period` plus `value` (or `low`/`high`), `source_url`, `warehouse_ref`, `notes`, `supersedes`. A new metric also needs `definition`.
2. Run `python3 scripts/append_rows.py new_rows.csv` (add `--dry-run` to validate only). It checks enums, dates, numeric fields, `supersedes` ids and that every metric has a definition, assigns `row_id` and `recorded_on`, appends to `inputs.csv`, and regenerates `inputs.json`, `latest.md` and the definitions block below.
3. Log new sources in the warehouse as usual and fill `warehouse_ref` when they have a W-id.
4. If a sweep finds a v11 driver that should be compared, add it to `v11_assumptions.csv` (this is the only file besides `inputs.csv` and `metric_definitions.csv` a sweep may append to).

Sources to prefer for sweeps: SpaceX IR and SEC filings (8-K, 10-Q), FCC filings, McDowell's Starlink statistics (planet4589.org), launch trackers, Reuters/Bloomberg/CNBC, analyst notes.

## v11 comparisons

`v11_assumptions.csv` holds the v11 bear/base/bull for each comparable metric and period. In v11 business tabs the "2026" column means Q4-26 flows or YE26 levels. Comparison basis differences (e.g. Q4-26 v11 vs Q3-26 actual) are written in the `note` column. Gap = latest minus v11 base.

## Metric definitions

<!-- DEFS-START -->

### Starlink

| Metric | Unit | Definition |
|---|---|---|
| `satellites_in_orbit_total` | sats | All Starlink satellites that reached orbit and have not re-entered, working or not (McDowell GCAT). Excludes Starshield. |
| `satellites_working_total` | sats | In-orbit satellites minus those screened/failed (McDowell). Not a service-availability test. |
| `satellites_in_operational_shells` | sats | Satellites at final operational shell altitude (McDowell column O). |
| `satellites_launched_cumulative` | sats | Cumulative Starlink satellites launched incl. failures. |
| `satellites_in_orbit_gen1` | sats | In-orbit Gen1 (V1.0/V1.5) satellites. |
| `satellites_in_orbit_v2_mini` | sats | In-orbit Gen2 satellites (V2 Mini, incl. Optimized and DTC variants). |
| `satellites_in_orbit_dtc` | sats | In-orbit direct-to-cell V2 Mini satellites (McDowell DTC shells). |
| `satellites_launched_dtc` | sats | Cumulative DTC V2 Mini satellites launched. |
| `satellites_in_orbit_v3` | sats | In-orbit V3 satellites (Starship-launched). |
| `v3_satellites_per_starship_flight` | sats/flight | V3 Starlink satellites deployed per Starship Starlink flight. |
| `starship_downlink_vs_falcon9` | x | Downlink capacity added per Starship V3 launch relative to one Falcon 9 V2 Mini launch. |
| `starlink_launches_month` | launches | Launches whose mission name is Starlink in the calendar month (UTC). Rideshares excluded. |
| `falcon9_starlink_launches_ytd` | launches | Falcon 9 Starlink launches year to date. |
| `starship_starlink_launches_ytd` | launches | Starship flights that deployed Starlink V3 satellites, year to date. |
| `consumer_subscribers` | M | Starlink consumer subscribers at period end (10-Q: unique service lines on Starlink.com accounts; personal incl. roam, plus business plans; excludes managed enterprise, aviation, maritime, government). |
| `consumer_net_adds` | M | Net additions to consumer subscribers in the quarter. |
| `enterprise_subscribers` | M | Managed enterprise/aviation/maritime/government subscriber count. NOT DISCLOSED as a number. |
| `consumer_arpu` | $/month | Starlink consumer monthly ARPU as reported. |
| `consumer_revenue` | $M | Consumer Starlink revenue for the quarter. |
| `enterprise_gov_revenue` | $M | Enterprise and government revenue within Connectivity (not split by sub-line). |
| `connectivity_adj_ebitda_margin` | % | Connectivity segment adjusted EBITDA / revenue. |
| `countries_markets_served` | # | Markets with Starlink service as reported by SpaceX. |
| `aircraft_equipped` | aircraft | Aircraft equipped with Starlink (company). |
| `aircraft_contracted` | aircraft | Aircraft under Starlink contract (company webcast). |
| `dtc_monthly_users` | M | Monthly active users of Starlink Mobile / direct-to-cell via MNO partners (company webcast). |
| `dtc_mno_partners` | # | Mobile network operator partners for Starlink Mobile. |
| `dtc_authorized_satellites_gen2` | sats | Satellites authorised for the Gen2 direct-to-cell constellation. |
| `starlink_mobile_direct_service_start` | date | Expected start of SpaceX-branded Starlink Mobile service in the US. |
| `spectrum_echostar_total` | $B | Headline value of spectrum purchased from EchoStar. |
| `terrestrial_cell_sites_planned` | sites | Terrestrial Starlink Mobile cell sites planned or contracted (number NOT DISCLOSED). |
| `bead_subsidy_forgone` | $M | Federal broadband subsidy SpaceX gave up to keep awarded locations. |
| `app_downloads` | M | Starlink app downloads in month (third-party proxy). |
| `terminal_production` | kits | Starlink kit/terminal production volume (NOT DISCLOSED). |
| `aviation_share_of_aircraft` | % | Share of commercial aircraft with Starlink installed or contracted (analyst/airline sources). |
| `consumer_arpu_app_basis` | $/month | App-tracked consumer ARPU from a third-party panel (different basis from reported ARPU). |
| `spectrum_echostar_cash_2027` | $B | Maximum cash payable to EchoStar in 2027 under the spectrum deal (reported). |
| `spectrum_grain_800mhz_price` | $B | Reported cash price for Grain 800MHz-band spectrum (unconfirmed by the parties). |
| `spectrum_tristar_aws3_mhz` | MHz | Spectrum acquired from Tristar (AWS-3 unpaired) approved by the FCC. |

### Launch

| Metric | Unit | Definition |
|---|---|---|
| `customer_launches` | launches | Launches flown for external customers (company definition, quarterly). |
| `internal_launches` | launches | Launches for SpaceX own use (mainly Starlink, Starship tests). |
| `total_launches` | launches | Customer + internal launches (company, quarterly). |
| `mass_to_orbit` | tonnes | Total payload mass launched to orbit (company). |
| `customer_payload_mass` | tonnes | Customer payload mass to orbit. |
| `internal_payload_mass` | tonnes | Internal (mostly Starlink) payload mass to orbit. |
| `launch_services_revenue` | $M | Launch services revenue (excl. launch & development). |
| `customer_launches_ytd` | launches | Customer launches year to date (company). |
| `customer_launches_fy_est` | launches | Dialectic run-rate estimate of FY26 customer launches (YTD + Q3 pace). |
| `spacex_orbital_launches_ytd` | launches | SpaceX orbital launch attempts year to date (Launch Library 2, UTC). |
| `falcon9_launches_ytd` | launches | Falcon 9 launches year to date. |
| `spacex_orbital_launches_month` | launches | SpaceX orbital launches in the calendar month (UTC). |
| `booster_landings_ytd` | landings | Successful stage landings/catches year to date. |
| `falcon9_booster_max_flights` | flights | Highest number of flights on a single Falcon 9 booster. |
| `falcon9_avg_mass_per_launch` | tonnes | Mass to orbit per launch (all launches). |
| `starship_launches_ytd` | launches | Starship launches (orbital + suborbital) in the year. |
| `starship_next_flight` | date | Next scheduled Starship flight (date or NET). |
| `starship_production_rate` | vehicles/month | Starship ship/booster production cadence (SpaceX claim; no audited number). |
| `starship_cadence_target` | text | Management Starship cadence guidance. |
| `starbase_tx_launch_capacity_permitted` | launches/yr | Annual Starship launch capacity currently permitted at the site. |
| `lc39a_launch_capacity_permitted` | launches/yr | Annual Starship capacity permitted at KSC LC-39A. |
| `slc37_launch_capacity_permitted` | launches/yr | Annual Starship capacity under DAF ROD at CCSFS SLC-37. |
| `starbase_la_first_launch` | year | Target year for first launch from Starbase, Louisiana. |
| `falcon9_commercial_sales_cutoff` | year | Last year for which SpaceX will sell new commercial Falcon 9 missions. |
| `starfall_missions_signed` | missions | Commercial Starfall (return capsule) missions contracted. |
| `launch_backlog` | $B | Contracted backlog (company claim). |
| `falcon_heavy_launches_ytd` | launches | Falcon Heavy launches in the calendar year to date. |
| `starbase_tx_launch_capacity_proposed` | launches/yr | Starship launches per year proposed in the Starbase TX environmental review phases (not yet permitted). |
| `total_launches_ytd` | launches | All SpaceX orbital launches (Falcon 9, Falcon Heavy, Starship orbital) in the calendar year to date. |

### Terrestrial compute (Colossus/Saturn)

| Metric | Unit | Definition |
|---|---|---|
| `installed_compute_gw` | GW | Nameplate compute installed (company, GW), terrestrial Colossus I+II. |
| `gw_added_in_year` | GW | Compute capacity added in the year (GW). |
| `gw_added_per_month` | GW/month | Current monthly compute build rate (management statement). |
| `avg_installed_compute_gw` | GW | Average installed compute during the year (GW). |
| `site_capacity_mw` | MW | Site power/IT capacity by campus (MW). |
| `rental_price_per_gpu_hour` | $/GPU-hr | Implied rent per GPU-hour (analyst estimate unless noted). |
| `external_rent_per_gw_yr` | $B/GW-yr | Annual external rent per GW of leased compute ($B per GW-year). |
| `revenue_per_avg_gw_yr` | $B/GW-yr | SI segment revenue annualised per average installed GW. |
| `external_contracted_run_rate` | $B/yr | Contracted external compute revenue run-rate at full ramp ($B/yr). |
| `customer_monthly_revenue` | $B/month | Monthly contracted revenue by customer ($B per month). |
| `customer_concentration_top` | % | Largest customer share of consolidated revenue. |
| `contract_terms` | text | Customer contract tenor and exit rights. |
| `customer_renewal_risk` | text | Reported renewal/non-renewal signals for key customers (text). |
| `external_rented_share` | % | Share of installed compute rented to external customers. |
| `gpus_colossus2_live` | GPUs | GPUs live at Colossus 2 (by type in notes). |
| `gpus_colossus2_target` | GPUs | GPU target at Colossus 2. |
| `rack_design` | text | Compute rack design facts. |
| `capex_per_gw_blended` | $B/GW | Capital cost per GW of compute built ($B per GW). |
| `capex_per_gw_added_q3` | $B/GW | SI capex divided by GW added in the period (leads capacity; use with care). |
| `gas_power_legal_risk` | text | Power-permitting status for compute sites (text). |
| `power_contracts` | MW | Contracted power supply (MW) by site. NOT AVAILABLE. |
| `anthropic_additional_gw_plan` | GW | Additional GW reported as plausible for Anthropic from SpaceX (Musk statement, unconfirmed). |
| `build_time_per_gw` | months | Time to build one GW of compute (management claim vs ARK-derived pace). |
| `gpu_adds_per_month` | GPUs/month | GPUs being brought online per month. |
| `gpus_anthropic_cluster` | GPUs | GPU count in the cluster leased to Anthropic (Colossus I+). |
| `site_capex_plan` | $B | Announced capex for a named site. |

### Orbital data centres (Starmind)

| Metric | Unit | Definition |
|---|---|---|
| `fcc_authorized_satellites` | sats | Satellites authorised by the FCC for the Starmind constellation. |
| `fcc_milestone_deployment_start` | date | FCC milestone: deployment start and cumulative satellite milestones. |
| `fcc_milestone_cumulative_sats` | sats | FCC cumulative satellite milestone. |
| `sat_power_peak_kw` | kW/sat | Per-satellite compute payload power (kW). |
| `fcc_2035_milestone_implied_gw` | GW | Illustrative power implied by FCC milestone if all satellites matched AI1 spec (licence ceiling, not a deployment forecast). |
| `first_starmind_launch` | text | Management timeline for first Starmind satellites. |
| `odc_gw_scale_year` | year | Year management expects GW-scale orbital compute. |
| `gigasat_factory` | text | Manufacturing capacity and timeline for orbital compute satellites. |
| `solar_cell_line_value` | EUR M | Supply-chain contracts for orbital compute (value). |
| `mw_per_starship_flight` | MW/flight | Orbital compute deployed per Starship flight (MW). No company disclosure. |
| `ark_levelized_cost_orbital` | $B/usable IT GW-yr | ARK levelized cost per usable IT GW-year, by chip acquisition year: orbital, SpaceX terrestrial, industry terrestrial. |
| `ark_chip_life_years` | years | ARK chip useful life assumption (years). |
| `competitor_odc_milestone` | text | Competitor orbital-compute milestones. |
| `mesh_optical_acquisition` | text | Supply-chain M&A for orbital compute. |
| `ark_levelized_cost_industry_terrestrial` | $B/usable IT GW-yr | ARK curve: industry-average terrestrial levelised cost per usable IT GW-year (chart-read, approximate). |
| `ark_levelized_cost_spacex_terrestrial` | $B/usable IT GW-yr | ARK curve: SpaceX terrestrial levelised cost per usable IT GW-year (chart-read, approximate). |
| `sat_power_avg_kw` | kW/sat | Average compute payload power per orbital data-centre satellite (AI1 spec). |

### Starshield/government

| Metric | Unit | Definition |
|---|---|---|
| `gov_share_of_revenue` | % | Government share of SpaceX revenue (management statement). |
| `enterprise_gov_revenue` | $M | Connectivity enterprise & government revenue (Starshield not separated). |
| `starshield_revenue` | $M | Starshield revenue (NOT DISCLOSED). |
| `sdn_backbone_award` | $B | Awarded value of Starshield/government contracts (USD B). |
| `nssl_missions_signed_q3` | missions | National security launch missions signed. |
| `nss_launches_ytd` | launches | National-security launches year to date. |
| `afrl_rocket_cargo_contract` | $M | Value of the AFRL Rocket Cargo contract. |
| `golden_dome_scale` | $B | Programme-level Golden Dome spending cited per decade (SpaceX share unknown). |
| `nasa_clps2_ceiling` | $B | NASA CLPS-2 combined contract ceiling across eight firms incl. SpaceX. |
| `nssl_phase3_lane2_award` | $B | NSSL Phase 3 Lane 2 award value to SpaceX (ceiling) and order-year values. |
| `sda_laser_study_award` | $M | Value of the SDA laser-link integration study award. |

### Capex/financing

| Metric | Unit | Definition |
|---|---|---|
| `capex_total` | $B | Total capital expenditure in the quarter ($B). |
| `capex_si` | $B | SI segment capex in the quarter. |
| `capex_space` | $B | Space segment capex in the quarter. |
| `capex_connectivity` | $B | Connectivity segment capex in the quarter. |
| `capex_plan_2026_30` | $B | Cumulative consolidated capex plan 2026-2030 (model). |
| `cellular_ma_provision` | $B | Provision for cellular build and spectrum/M&A within the capex plan. |
| `cash_and_securities` | $B | Cash, equivalents and marketable securities. |
| `total_debt_principal` | $B | Debt principal outstanding (ex finance leases). |
| `net_cash` | $B | Cash and securities less debt incl. finance leases (principal). |
| `existing_debt_weighted_coupon` | % | Weighted coupon on existing notes. |
| `interest_expense` | $M | Interest expense in the quarter. |
| `saturn_class_a3_yield` | % | Pricing of the Saturn Funding Trust bonds (Apollo-managed SPV). |
| `cds_5y` | bp | SpaceX 5-year CDS spread (bp). |
| `credit_rating_fitch` | text | Credit ratings. |
| `revenue_total` | $B | Consolidated revenue in the quarter. |
| `revenue_guidance` | $B | Management revenue guidance or targets. |
| `arr_target` | $B | Annualised run-rate revenue targets (December-month annualised). |
| `self_funding` | text | Management comments on how the build is funded. |
| `apollo_lease_commitment` | $B | Size of the binding master finance-lease commitment with the Apollo-managed lessor (8-K). |
| `saturn_bonds_priced` | $B | Face amount of the three-part Saturn Funding Trust secured notes as priced (IFR). |
| `saturn_package_headline` | $B | Headline size of the Apollo/Goldman Saturn package including senior and subordinated pieces (press; differs by outlet). |

### Share count

| Metric | Unit | Definition |
|---|---|---|
| `shares_outstanding_basic` | M | Basic shares outstanding (all classes) per company filings. |
| `fully_diluted_shares` | M | Fully diluted share count used by Dialectic. |
| `cursor_s8_plan_shares` | M | Shares issuable under assumed Cursor equity plans. |
| `trump_accounts_new_shares` | M | New shares to be issued for the Trump Accounts gift (M). |
| `musk_gift_shares` | M | Existing shares gifted by insiders (no dilution). |
| `lockup_release` | M | Lock-up expiries (million shares). |
| `free_float_share` | % | Free float as share of shares outstanding. |
| `short_interest` | M | Short interest (million shares). |
| `strategic_holdings` | M | 13F holdings of strategic holders (Alphabet; Nvidia in notes). |
| `spcx_close` | $/share | SPCX official close. |

### Cursor/Grok (SI products)

| Metric | Unit | Definition |
|---|---|---|
| `grok_mau` | M | Monthly users who interacted with Grok AI features (company definition: at least once in the 30 days to measurement). |
| `paid_subscribers_total` | M | Active paid subscribers across X Premium and SuperGrok tiers (company). |
| `supergrok_subscribers` | M | Active SuperGrok-family paid subscribers. |
| `grok_bot_paid_weekly_users` | M | Paid weekly users of the Grok Bot agent (management, undefined metric). |
| `enterprise_1m_customers_growth` | % | Growth in Grok enterprise customers above $1M run-rate (count NOT DISCLOSED). |
| `cursor_revenue_in_quarter` | $M | Cursor revenue contribution in the quarter. |
| `cursor_annualized_revenue` | $B | Cursor annualised revenue / ARR ($B). |
| `cursor_paid_users` | M | Cursor paid users/seats (definition unclear; NOT DISCLOSED by SpaceX). |
| `model_release` | date | Grok model or product releases (name in value, date in as_of). |
| `api_tokens_per_day` | B tokens/day | Grok API tokens served per day (OpenRouter proxy; company total not disclosed). |
| `compute_allocated_gw` | GW | Compute used internally (Grok, Cursor, X) in GW; no product split disclosed. |
| `serving_cost_signal` | text | Qualitative serving-cost/limit statements. |
| `agent_pull_requests_per_month` | PRs | Self-reported productivity facts for Grok Bot. |

### x.com

| Metric | Unit | Definition |
|---|---|---|
| `mau_x_and_grok_combined` | M | Monthly active users across X and Grok combined (company definition; X-only NOT DISCLOSED). |
| `posts_per_day` | M | Posts per day on X. |
| `dau` | M | Daily active users (NOT DISCLOSED). |
| `time_spent_per_user` | minutes/day | Average time spent per user on X (NOT DISCLOSED). |
| `advertising_revenue` | $M | X advertising revenue within SI segment (quarterly). |
| `advertising_revenue_ytd` | $M | X advertising revenue year to date. |
| `advertising_revenue_fy_est` | $M | Dialectic range for FY26 X advertising revenue (YTD + Q4 scenarios). |
| `premium_subscribers` | M | Paid subscribers on X Premium tiers. |
| `subscription_revenue_growth_2025` | $M | Increase in X subscription revenue (S-1). |
| `subscription_bundle` | text | Subscription structure changes. |
| `data_licensing_revenue` | $M | X data licensing revenue (NOT DISCLOSED). |

### X Money

| Metric | Unit | Definition |
|---|---|---|
| `launch_milestone` | date | X Money launch milestones (event in value, date in as_of). |
| `licensed_states` | states | US states (plus DC) where X Payments LLC is licensed. |
| `apy` | % | Headline deposit yield offered. |
| `card_cashback` | % | Card cashback rate. |
| `eligible_base_premium_subscribers` | M | Size of the initially eligible user base (proxy). |
| `users` | M | X Money users (NOT DISCLOSED); also card holders, deposits, payment volume. |

<!-- DEFS-END -->
