# Latest physical inputs vs v11

Generated 2026-11-27 from `inputs.csv` (310 rows, 310 live). Regenerate with `python3 scripts/build_latest.py`; do not edit by hand.

**Reading the tables.** One row per metric and period. Time-series actuals (periods like Q3-26 or 2026-11) show only the newest point; forecasts, guidance and named items show the newest row per period. *v11 base [bear–bull]* is the Q3 WORKING v11 value for the same period; **Gap = latest − v11 base** (% of base when meaningful; pp for percentages; a range input gives a gap range). `n/c` = not comparable (different basis, shown in notes in `v11_assumptions.csv`); `n/d` = not disclosed by any source found; blank v11 = no v11 driver; † = not like-for-like (different date, basis or definition: see `note` in `v11_assumptions.csv`). Type: A actual, G guidance, E analyst estimate, R Ryan assumption. Credibility: H/M/L. Dense series (ARK curves, monthly launches, satellite snapshots) appear for selected periods only; full history is in `inputs.csv`.

## Starlink

| Metric (unit) | Period | Latest | As of | Source | Cred/Type | v11 base [bear–bull] | Gap |
|---|---|---|---|---|---|---|---|
| satellites_in_orbit_total (sats) |  | 11,195 | 2026-11-26 | [Jonathan McDowell, Starlink statistics (planet4…](https://planet4589.org/space/con/star/stats.html) W-010 | H/A | 11,150 | +45 † |
| satellites_working_total (sats) |  | 11,181 | 2026-11-26 | [Jonathan McDowell, Starlink statistics (planet4…](https://planet4589.org/space/con/star/stats.html) W-010 | H/A |  |  |
| satellites_in_operational_shells (sats) |  | 9,643 | 2026-11-26 | [Jonathan McDowell, Starlink statistics (planet4…](https://planet4589.org/space/con/star/stats.html) | H/A |  |  |
| satellites_launched_cumulative (sats) |  | 13,122 | 2026-11-26 | [Jonathan McDowell, Starlink statistics (planet4…](https://planet4589.org/space/con/star/stats.html) | H/A |  |  |
| satellites_in_orbit_gen1 (sats) |  | 3,088 | 2026-11-26 | [Jonathan McDowell, Starlink statistics (planet4…](https://planet4589.org/space/con/star/stats.html) | H/A |  |  |
| satellites_in_orbit_v2_mini (sats) |  | 8,055 | 2026-11-26 | [Jonathan McDowell, Starlink statistics (planet4…](https://planet4589.org/space/con/star/stats.html) | H/A |  |  |
| satellites_in_orbit_dtc (sats) |  | 636 | 2026-11-26 | [Jonathan McDowell, Starlink statistics (planet4…](https://planet4589.org/space/con/star/stats.html) | H/A |  |  |
| satellites_launched_dtc (sats) |  | 674 | 2026-11-26 | [Jonathan McDowell, Starlink statistics (planet4…](https://planet4589.org/space/con/star/stats.html) | H/A | 674 | 0 |
| satellites_in_orbit_v3 (sats) |  | 52 | 2026-11-26 | [Jonathan McDowell, Starlink statistics (planet4…](https://planet4589.org/space/con/star/stats.html) W-103 | H/A |  |  |
| v3_satellites_per_starship_flight (sats/flight) | 2026 | 26 | 2026-11-14 | [SpaceX Flight 15 mission page](https://www.spacex.com/launches/starship-flight-15/) W-103 | H/A | 26 | 0 |
| starship_downlink_vs_falcon9 (x) |  | 10 | 2026-10-20 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/G | 10 | 0 |
| starship_downlink_vs_falcon9 (x) | Florida | 20 | 2026-11-05 | [Ars Technica (Eric Berger), 9 Nov 2026](https://arstechnica.com/space/2026/11/spacex-now-fundamentally-an-infrastructure-company-senior-official-says/) W-086 | M/G |  |  |
| starlink_launches_month (launches) | 2026-11 | 1 | 2026-11-24 | [The Space Road, Starlink launches 2026 (Launch…](https://thespaceroad.com/launches/2026/starlink/) W-010 | M/A |  |  |
| falcon9_starlink_launches_ytd (launches) | 2026 | 85 | 2026-11-24 | [The Space Road, Starlink launches 2026 (Launch…](https://thespaceroad.com/launches/2026/starlink/) W-010 | M/A | 87 | -2 (-2%) |
| starship_starlink_launches_ytd (launches) | 2026 | 2 | 2026-11-14 | [The Space Road, Starlink launches 2026 (Launch…](https://thespaceroad.com/launches/2026/starlink/) W-103 | H/A |  |  |
| consumer_subscribers (M) | Q3-26 | 13.6 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A | 13.6 | 0 |
| consumer_subscribers (M) | Q3-26 | 13.5 | 2026-10-06 | [Finvaulta summary of Deutsche Bank 'Starlink Su…](https://finvaulta.com/research/deutsche-bank/starlink-subscriber-tracker-2026-10-06) W-017 | M/E | 13.6 | -0.1 (-1%) |
| consumer_subscribers (M) | YE26 | 16 | 2026-11-10 | [Investing.com, 10 Nov 2026](https://www.investing.com/news/analyst-ratings/keybanc-starlink-app-downloads-rise-5-in-october-amid-churn-93CH-5014572) W-095 | L/E | 15.2 [15.2–15.4] | +0.8 (+5%) |
| consumer_net_adds (M) | Q3-26 | 1.6 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| consumer_net_adds (M) | Q4-26 | 2.4 | 2026-11-10 | [Investing.com, 10 Nov 2026](https://www.investing.com/news/analyst-ratings/keybanc-starlink-app-downloads-rise-5-in-october-amid-churn-93CH-5014572) W-095 | M/E | 1.6 [1.6–1.8] | +0.8 (+50%) |
| enterprise_subscribers (M) | Q3-26 | **n/d** | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| consumer_arpu ($/month) | Q3-26 | 69 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A | 69 | 0 |
| consumer_arpu_app_basis ($/month) | 2026-10 | 113 | 2026-11-10 | [Investing.com, 10 Nov 2026](https://www.investing.com/news/analyst-ratings/keybanc-starlink-app-downloads-rise-5-in-october-amid-churn-93CH-5014572) W-095 | L/E |  |  |
| consumer_revenue ($M) | Q3-26 | 3,121 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| enterprise_gov_revenue ($M) | Q3-26 | 2,127 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| connectivity_adj_ebitda_margin (%) | Q3-26 | 66.7% | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A | 66.7% | 0pp |
| countries_markets_served (#) | Q3-26 | 174 | 2026-09-30 | [Axis Intelligence, Starlink statistics (13 Nov…](https://axis-intelligence.com/starlink-statistics/) W-017 | H/A |  |  |
| countries_markets_served (#) | Q3-26 | 205 | 2026-10-06 | [Finvaulta summary of Deutsche Bank 'Starlink Su…](https://finvaulta.com/research/deutsche-bank/starlink-subscriber-tracker-2026-10-06) W-017 | L/E |  |  |
| aircraft_equipped (aircraft) | Q3-26 | 3,800 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-023 | H/A | 3,800 | 0 |
| aircraft_contracted (aircraft) | Q3-26 | 12,000 | 2026-10-20 | [NextGComm, SpaceX Starlink Q3 2026 briefing (22…](https://www.nextgcomm.com/market-insight-spacex-starlink-q3-2026-results-connectivity-briefing/) W-023 | M/A | 12,000 | 0 |
| aviation_share_of_aircraft (%) | Oct-26 | 9% | 2026-10-12 | [Investing.com, 12 Oct 2026: Jefferies Starlink…](https://www.investing.com/news/analyst-ratings/jefferies-sees-starlink-on-23-of-aircraft-by-2028-on-scale-advantage-93CH-4944848) W-023 | M/E |  |  |
| aviation_share_of_aircraft (%) | 2028 | 23% | 2026-10-12 | [Investing.com, 12 Oct 2026: Jefferies Starlink…](https://www.investing.com/news/analyst-ratings/jefferies-sees-starlink-on-23-of-aircraft-by-2028-on-scale-advantage-93CH-4944848) W-023 | M/E |  |  |
| dtc_monthly_users (M) | Q3-26 | 22 | 2026-10-20 | [NextGComm, SpaceX Starlink Q3 2026 briefing (22…](https://www.nextgcomm.com/market-insight-spacex-starlink-q3-2026-results-connectivity-briefing/) W-034 | M/A | 22 | 0 |
| dtc_mno_partners (#) | Q3-26 | 30 | 2026-10-20 | [Axis Intelligence, Starlink statistics (13 Nov…](https://axis-intelligence.com/starlink-statistics/) | L/A |  |  |
| dtc_authorized_satellites_gen2 (sats) | 2035 | 15,000 | 2026-10-06 | [Via Satellite, 8 Oct 2026](https://www.satellitetoday.com/connectivity/2026/10/08/spacex-moves-to-acquire-nationwide-low-band-spectrum-for-starlink-mobile/) W-013 | H/A |  |  |
| starlink_mobile_direct_service_start (date) | 2028 | H1-2028 | 2026-10-29 | [FCC October 2026 Open Meeting agenda](https://www.fcc.gov/October2026) W-046 | L/G |  |  |
| spectrum_echostar_total ($B) | 2026 | 17 | 2026-10-29 | [FCC October 2026 Open Meeting agenda](https://www.fcc.gov/October2026) W-046 | M/A |  |  |
| spectrum_echostar_cash_2027 ($B) | 2027 | 8.5 | 2026-10-08 | [Semafor exclusive, Ellen DiMauro & Liz Hoffman,…](https://www.semafor.com/article/10/22/2026/spacex-40b-debt-deal-will-cost-it-as-ai-fears-spread) W-006 | M/G | 8.5 | 0 |
| spectrum_grain_800mhz_price ($B) | 2027 | 8 | 2026-10-13 | [Grain Management press release (PRNewswire, 8 O…](https://www.prnewswire.com/news-releases/grain-management-announces-definitive-agreement-to-sell-nationwide-800-mhz-spectrum-portfolio-to-spacex-302902974.html) W-012 | L/E |  |  |
| spectrum_tristar_aws3_mhz (MHz) | 2026 | 15 | 2026-10-21 | [FCC October 2026 Open Meeting agenda](https://www.fcc.gov/October2026) W-046 | H/A |  |  |
| terrestrial_cell_sites_planned (sites) | 2027 | **n/d** | 2026-11-04 | [Business Wire press release, 4 Nov 2026](https://www.businesswire.com/news/home/20261104680757/en/SpaceX-Selects-Qualcomm-to-Accelerate-Starlink-Mobiles-Nationwide-5G-Network) W-072 | M/G |  |  |
| bead_subsidy_forgone ($M) | 2026 | 738 | 2026-11-24 | [Sawyer Merritt on X citing NTIA, 24 Nov](https://x.com/SawyerMerritt/status/2125314062997467640) W-130 | M/A |  |  |
| app_downloads (M) | 2026-10 | 1.16 | 2026-11-10 | [Investing.com, 10 Nov 2026](https://www.investing.com/news/analyst-ratings/keybanc-starlink-app-downloads-rise-5-in-october-amid-churn-93CH-5014572) W-095 | M/E |  |  |
| terminal_production (kits) | Q3-26 | **n/d** | 2026-10-20 | [NextGComm, SpaceX Starlink Q3 2026 briefing (22…](https://www.nextgcomm.com/market-insight-spacex-starlink-q3-2026-results-connectivity-briefing/) W-034 | M/A |  |  |

## Launch

| Metric (unit) | Period | Latest | As of | Source | Cred/Type | v11 base [bear–bull] | Gap |
|---|---|---|---|---|---|---|---|
| customer_launches (launches) | Q3-26 | 12 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| internal_launches (launches) | Q3-26 | 23 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| total_launches (launches) | Q3-26 | 35 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| mass_to_orbit (tonnes) | Q3-26 | 476 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| customer_payload_mass (tonnes) | Q3-26 | 119 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| internal_payload_mass (tonnes) | Q3-26 | 358 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| launch_services_revenue ($M) | Q3-26 | 1,130 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| customer_launches_ytd (launches) | 2026 | 29 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| customer_launches_fy_est (launches) | 2026 | 41 | 2026-10-20 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | M/E | 48 | -7 (-15%) |
| total_launches_ytd (launches) | 2026 | 113 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| spacex_orbital_launches_ytd (launches) | 2026 | 128 | 2026-11-24 | [The Space Road, SpaceX launches 2026 (Launch Li…](https://thespaceroad.com/launches/2026/spacex/) | M/A |  |  |
| falcon9_launches_ytd (launches) | 2026 | 123 | 2026-11-24 | [The Space Road, SpaceX launches 2026 (Launch Li…](https://thespaceroad.com/launches/2026/spacex/) W-096 | M/A |  |  |
| falcon_heavy_launches_ytd (launches) | 2026 | 3 | 2026-11-24 | [The Space Road, SpaceX launches 2026 (Launch Li…](https://thespaceroad.com/launches/2026/spacex/) W-041 | M/A |  |  |
| spacex_orbital_launches_month (launches) | 2026-11 | 6 | 2026-11-24 | [The Space Road, SpaceX launches 2026 (Launch Li…](https://thespaceroad.com/launches/2026/spacex/) | M/A |  |  |
| booster_landings_ytd (landings) | 2026 | 129 | 2026-11-24 | [The Space Road, SpaceX launches 2026 (Launch Li…](https://thespaceroad.com/launches/2026/spacex/) | M/A |  |  |
| falcon9_booster_max_flights (flights) | 2026 | 37 | 2026-08-25 | [Space.com, SpaceX sets rocket-reuse record on 1…](https://www.space.com/space-exploration/launches-spacecraft/spacex-starship-record-37th-booster-flight-100-falcon-9-launches) | M/A |  |  |
| falcon9_avg_mass_per_launch (tonnes) | Q3-26 | 13.6 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | M/A | 13.6 | 0 |
| starship_launches_ytd (launches) | 2026 | 5 | 2026-11-13 | [Wikipedia, List of Starship launches; NASASpace…](https://en.wikipedia.org/wiki/List_of_Starship_launches) W-103 | M/A | 5 | 0 |
| starship_next_flight (date) | Flight 16 | NET 2026-12-10 | 2026-11-26 | [Wikipedia, Starship flight 16](https://en.wikipedia.org/wiki/Starship_flight_16) W-103 | L/G |  |  |
| starship_production_rate (vehicles/month) | Nov-26 | **n/d** | 2026-11-14 | [SpaceX Flight 15 mission page](https://www.spacex.com/launches/starship-flight-15/) W-103 | L/G |  |  |
| starship_cadence_target (text) | 2027 | weekly in H1-27; >=2/week by end-27 | 2026-10-20 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | M/G | 65 [65–75] | n/c |
| starbase_tx_launch_capacity_permitted (launches/yr) | 2026 | 25 | 2025-12-31 | [FAA Notice of Intent to prepare a PEIS, FR Doc…](https://www.federalregister.gov/d/2026-20963) W-020 | H/A | 25 | 0 |
| starbase_tx_launch_capacity_proposed (launches/yr) | Phase 1 | 100 | 2026-10-13 | [FAA Notice of Intent to prepare a PEIS, FR Doc…](https://www.federalregister.gov/d/2026-20963) W-020 | H/G | 100 | 0 |
| starbase_tx_launch_capacity_proposed (launches/yr) | Phase 2 | 456 | 2026-10-13 | [FAA Notice of Intent to prepare a PEIS, FR Doc…](https://www.federalregister.gov/d/2026-20963) W-020 | H/G | 456 | 0 |
| lc39a_launch_capacity_permitted (launches/yr) | 2027 | 44 | 2026-10-13 | [FAA Notice of Intent to prepare a PEIS, FR Doc…](https://www.federalregister.gov/d/2026-20963) W-020 | H/A | 44 | 0 |
| slc37_launch_capacity_permitted (launches/yr) | 2028 | 76 | 2026-10-13 | [FAA Notice of Intent to prepare a PEIS, FR Doc…](https://www.federalregister.gov/d/2026-20963) W-020 | M/A | 76 | 0 |
| starbase_la_first_launch (year) | 2029 | 2029 | 2026-10-20 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-048 | H/G |  |  |
| falcon9_commercial_sales_cutoff (year) | 2028 | 2028 | 2026-10-29 | [Ars Technica, 29 Oct 2026: SpaceX no longer nee…](https://arstechnica.com/space/2026/10/spacex-no-longer-needs-nasa-and-thats-a-problem-for-americas-space-agency/) W-059 | H/G |  |  |
| starfall_missions_signed (missions) | Q3-26 | 3 | 2026-10-20 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-066 | H/A |  |  |
| launch_backlog ($B) | Q3-26 | 63 | 2026-10-20 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | L/A |  |  |

## Terrestrial compute (Colossus/Saturn)

| Metric (unit) | Period | Latest | As of | Source | Cred/Type | v11 base [bear–bull] | Gap |
|---|---|---|---|---|---|---|---|
| installed_compute_gw (GW) | Q3-26 | 1.7 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A | 1.7 | 0 |
| installed_compute_gw (GW) | Oct-26 | 2.2 | 2026-10-31 | [SpaceX Q3-26 earnings call transcript (20 Oct 2…](https://singjupost.com/transcript-spacex-spcx-q3-2026-earnings-call/) W-034 | M/A |  |  |
| installed_compute_gw (GW) | YE26 | 2.5–3 | 2026-10-20 | [SpaceX Q3-26 earnings call transcript (20 Oct 2…](https://singjupost.com/transcript-spacex-spcx-q3-2026-earnings-call/) W-034 | H/G | 2.75 [2.5–3] | -0.25 (-9%) … +0.25 (+9%) |
| installed_compute_gw (GW) | YE27 | 13 | 2026-10-20 | [SpaceX Q3-26 earnings call transcript (20 Oct 2…](https://singjupost.com/transcript-spacex-spcx-q3-2026-earnings-call/) W-034 | M/G | 8 [6–11] | +5 (+62%) |
| installed_compute_gw (GW) | YE26 | 2.3 | 2026-10-19 | [Pepperstone (Chris Weston), 19 Oct](https://pepperstone.com/en/insights/market-analysis/equities/spacex-q3-earnings-preview-ai-growth-capex-and-stock-risks) W-031 | L/E | 2.75 [2.5–3] | -0.45 (-16%) |
| gw_added_in_year (GW) | 2027 | 10 | 2026-10-20 | [SpaceX Q3-26 earnings call transcript (20 Oct 2…](https://singjupost.com/transcript-spacex-spcx-q3-2026-earnings-call/) W-034 | M/G | 5.25 [3.5–8] | +4.75 (+90%) |
| gw_added_per_month (GW/month) | Nov-26 | 0.5 | 2026-11-18 | [Singju Post transcript (TomorrowX)](https://singjupost.com/transcript-elon-musk-on-why-the-future-should-make-you-glad-to-be-alive-tomorrowx-summit/) W-125 | M/A | 0.35 [0.267–0.433] | +0.15 (+43%) |
| gw_added_per_month (GW/month) | YE27 | 1 | 2026-11-18 | [Singju Post transcript (TomorrowX)](https://singjupost.com/transcript-elon-musk-on-why-the-future-should-make-you-glad-to-be-alive-tomorrowx-summit/) W-125 | L/G | 0.5 [0.167–0.833] | +0.5 (+100%) |
| avg_installed_compute_gw (GW) | 2027 | 5 | 2026-10-28 | [Fitch Ratings, 28 Oct 2026](https://www.fitchratings.com/research/corporate-finance/spacexs-bbb-rating-unchanged-by-gpu-lease-transaction-28-10-2026) W-050 | M/E | 5.469 [4.812–6.625] | -0.469 (-9%) |
| avg_installed_compute_gw (GW) | 2028 | 9.5 | 2026-10-28 | [Fitch Ratings, 28 Oct 2026](https://www.fitchratings.com/research/corporate-finance/spacexs-bbb-rating-unchanged-by-gpu-lease-transaction-28-10-2026) W-050 | M/E | 10 [8–12.5] | -0.5 (-5%) |
| site_capacity_mw (MW) | Colossus 2 | 946 | 2026-09-26 | [Benzinga on Musk's X post (Sep 2026)](https://www.benzinga.com/markets/tech/26/09/61991512/elon-musk-says-spacexais-colossus-2-could-run-more-than-1-2-million-nvidia-gb200-and-gb300-chips-by-year-end-if-we-get-lucky) W-011 | M/E |  |  |
| site_capacity_mw (MW) | Colossus I | 300 | 2026-10-10 | [ZeroHedge on X, 10 Oct 2026 (shared by Ryan)](https://x.com/zerohedge/status/2109037797273399513) W-016 | M/E |  |  |
| site_capacity_mw (MW) | Colossus II planned | 2,410 | 2026-10-10 | [ZeroHedge on X, 10 Oct 2026 (shared by Ryan)](https://x.com/zerohedge/status/2109037797273399513) W-016 | L/E |  |  |
| site_capacity_mw (MW) | Cochise AZ full build | 6,000 | 2026-11-04 | [KVOA (News 4 Tucson), 4 Nov 2026](https://www.kvoa.com/news/cochisecounty/spacex-hosts-rowdy-meeting-on-proposed-cochise-co-data-center-campus/article_3a9de0c9-74e8-4f46-a00e-083a8cfda0d3.html) W-075 | M/G |  |  |
| site_capacity_mw (MW) | Starbase TX phase 1 | 748 | 2026-11-06 | [City of Starbase public hearing notice (PDF)](https://cdn.prod.website-files.com/67fcab04e05680343de9ea4e/6aee00848f7bbe0cdee604da_6aee005cf2854ef8fc7713ed_Public_Hearing_Notice_Tax_Abatement_Dec9_2026.pdf) W-082 | M/G |  |  |
| site_capex_plan ($B) | Cochise AZ | 50 | 2026-11-12 | [Reuters via Investing.com, 12 Nov 2026](https://www.investing.com/news/stock-market-news/spacex-to-invest-over-74-billion-in-supercompute-facilities-in-texas-arizona-5022690) W-100 | H/G |  |  |
| site_capex_plan ($B) | Starbase TX | 24 | 2026-11-12 | [Reuters via Investing.com, 12 Nov 2026](https://www.investing.com/news/stock-market-news/spacex-to-invest-over-74-billion-in-supercompute-facilities-in-texas-arizona-5022690) W-100 | H/G |  |  |
| rental_price_per_gpu_hour ($/GPU-hr) | Anthropic (Colossus I+) | 5.26 | 2026-10-10 | [Deutsche Bank tables via ZeroHedge](https://www.zerohedge.com/markets/spot-four-times-hurdle-what-50-billion-gigawatt-neocloud-rents-say-about-ai-revenue-gap) W-016 | L/E |  |  |
| rental_price_per_gpu_hour ($/GPU-hr) | Google | 11.46 | 2026-10-10 | [Deutsche Bank tables via ZeroHedge](https://www.zerohedge.com/markets/spot-four-times-hurdle-what-50-billion-gigawatt-neocloud-rents-say-about-ai-revenue-gap) W-016 | L/E |  |  |
| rental_price_per_gpu_hour ($/GPU-hr) | Reflection | 11.74 | 2026-10-10 | [Deutsche Bank tables via ZeroHedge](https://www.zerohedge.com/markets/spot-four-times-hurdle-what-50-billion-gigawatt-neocloud-rents-say-about-ai-revenue-gap) W-016 | L/E |  |  |
| rental_price_per_gpu_hour ($/GPU-hr) | Blackwell spot, small clusters | 10–12 | 2026-11-25 | [Wccftech, 25 Nov](https://wccftech.com/spacex-reportedly-slashes-blackwell-gpu-spot-rental-prices-to-10-12-hour-as-anthropic-dithers-on-renewing-its-compute-contract-for-50000-h200s/) W-135 | L/E |  |  |
| external_rent_per_gw_yr ($B/GW-yr) | Q3-26 | 30–33 | 2026-10-20 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | M/E | 36 [33–38] | -6 (-17%) … -3 (-8%) † |
| external_rent_per_gw_yr ($B/GW-yr) | spot | 40–50 | 2026-10-10 | [Deutsche Bank / Goldman rate card via ZeroHedge](https://www.zerohedge.com/markets/spot-four-times-hurdle-what-50-billion-gigawatt-neocloud-rents-say-about-ai-revenue-gap) W-016 | M/E | 60 | -20 (-33%) … -10 (-17%) |
| external_rent_per_gw_yr ($B/GW-yr) | new-contracts | 50 | 2026-11-06 | [Baron Capital YouTube, Musk-Baron fireside chat…](https://www.youtube.com/watch?v=ir-DFO_5yPw) W-080 | M/A | 60 | -10 (-17%) |
| revenue_per_avg_gw_yr ($B/GW-yr) | Q3-26 | 19.5 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | M/A | 23.85 [21–24.95] | -4.35 (-18%) † |
| external_contracted_run_rate ($B/yr) | Dec-26 | 50 (48.6–50) | 2026-11-23 | [Dialectic calc from Anthropic S-1 (Yahoo Financ…](https://finance.yahoo.com/technology/ai/articles/anthropic-discloses-120-5-billion-140613686.html) W-128 | M/E | 45.54 [36.3–50.16] | +4.46 (+10%) |
| customer_monthly_revenue ($B/month) | Anthropic, from Dec-26 | 3.1 | 2026-10-26 | [Yahoo Finance, William Foxley, 26 Oct 2026](https://finance.yahoo.com/technology/ai/articles/anthropic-discloses-120-5-billion-140613686.html) W-043 | H/A |  |  |
| customer_monthly_revenue ($B/month) | Anthropic, May-26 rate | 1.25 | 2026-05-03 | [Reuters (via StreetInsider), 'Anthropic's $518…](https://www.streetinsider.com/Reuters/Anthropics+%24518+billion+AI+buildout+hinges+largely+on+deals+that+cannot+be+canceled%2C+filing+shows/27116899.html) W-001 | H/A |  |  |
| customer_monthly_revenue ($B/month) | Google, 2026 start | 0.92 | 2026-10-08 | [AI Tech Daily citing CNBC 5 Jun 2026 (regulator…](https://www.aitechdaily.com/spacex-40-billion-apollo-nvidia-chip-debt/) W-002 | M/A |  |  |
| customer_monthly_revenue ($B/month) | Google, NYT Nov-26 | 0.8 | 2026-11-23 | [Investing.com summary of NYT, 23 Nov 2026](https://www.investing.com/news/stock-market-news/musks-ai-push-faces-a-dilemma-as-rivals-become-major-customers-5046067) W-128 | M/A |  |  |
| customer_monthly_revenue ($B/month) | Reflection | 0.15 | 2026-10-08 | [AI Tech Daily citing CNBC 5 Jun 2026 (regulator…](https://www.aitechdaily.com/spacex-40-billion-apollo-nvidia-chip-debt/) W-002 | M/A |  |  |
| customer_monthly_revenue ($B/month) | 3rd customer (unverified) | 1.11 | 2026-09-26 | [Benzinga on Musk's X post (Sep 2026)](https://www.benzinga.com/markets/tech/26/09/61991512/elon-musk-says-spacexais-colossus-2-could-run-more-than-1-2-million-nvidia-gb200-and-gb300-chips-by-year-end-if-we-get-lucky) W-011 | L/E |  |  |
| customer_concentration_top (%) | Q3-26 | 34.5% | 2026-10-29 | [Fitch Ratings 28 Oct 2026 via Investing.com](https://www.investing.com/news/stock-market-news/spacexs-40-billion-gpu-lease-wont-affect-its-credit-rating--fitch-4979523) W-055 | M/A |  |  |
| contract_terms (text) | 2027 | 3-yr typical; 90-day exit | 2026-10-28 | [Fitch Ratings, 28 Oct 2026](https://www.fitchratings.com/research/corporate-finance/spacexs-bbb-rating-unchanged-by-gpu-lease-transaction-28-10-2026) W-050 | M/A |  |  |
| customer_renewal_risk (text) | 2027 | Anthropic: not renewing ~50k H200 (unconfirmed) | 2026-11-25 | [Wccftech, 25 Nov](https://wccftech.com/spacex-reportedly-slashes-blackwell-gpu-spot-rental-prices-to-10-12-hour-as-anthropic-dithers-on-renewing-its-compute-contract-for-50000-h200s/) W-135 | L/E |  |  |
| anthropic_additional_gw_plan (GW) | unspecified | 10 | 2026-11-18 | [CNBC, 19 Nov](https://www.cnbc.com/2026/11/19/elon-musk-jensen-huang-midterms.html) W-114 | L/G |  |  |
| external_rented_share (%) | Q3-26 | 50% | 2026-10-20 | [SpaceX Q3-26 earnings call transcript (20 Oct 2…](https://singjupost.com/transcript-spacex-spcx-q3-2026-earnings-call/) W-034 | M/A | 55% [50%–55%] | -5pp |
| gpus_colossus2_live (GPUs) | Sep-26 | 550,000 | 2026-09-26 | [Benzinga on Musk's X post (Sep 2026)](https://www.benzinga.com/markets/tech/26/09/61991512/elon-musk-says-spacexais-colossus-2-could-run-more-than-1-2-million-nvidia-gb200-and-gb300-chips-by-year-end-if-we-get-lucky) W-011 | M/A |  |  |
| gpus_colossus2_target (GPUs) | YE26 | 1,200,000 | 2026-10-31 | [Stocktwits, 1 Nov 2026: SPCX jumps overnight, M…](https://stocktwits.com/news-articles/markets/equity/spcx-stock-musk-tsmc-terafab-talks-capex-efficiency-greatly-underestimated/cNG9KfcR92f) W-063 | M/G |  |  |
| gpus_anthropic_cluster (GPUs) | Colossus I+ | 325,000 | 2026-10-10 | [ZeroHedge on X, 10 Oct 2026 (shared by Ryan)](https://x.com/zerohedge/status/2109037797273399513) W-016 | L/E |  |  |
| gpu_adds_per_month (GPUs/month) | Q4-26 | 220,000 | 2026-10-20 | [SpaceX Q3-26 earnings call transcript (20 Oct 2…](https://singjupost.com/transcript-spacex-spcx-q3-2026-earnings-call/) W-034 | M/A |  |  |
| rack_design (text) | 2027 | 72 Rubin GPU packages per rack ('Kessel') | 2026-11-10 | [Tom's Hardware](https://www.tomshardware.com/tech-industry/artificial-intelligence/spacex-develops-its-own-kessel-rack-scale-system-featuring-72-nvidia-rubin-gpus-for-data-centers-in-space-report-claims-replaces-conventional-nvlink-cable-assemblies-with-a-massive-84-layer-printed-circuit-board) W-099 | M/E |  |  |
| capex_per_gw_blended ($B/GW) | thru Q2-26 | 29.6 | 2026-10-17 | [ARK chart via Kyle Reidhead (X)](https://x.com/kylereidhead/status/2111464762580377885) W-030 | M/E | 36 [46–32.6] | -6.4 (-18%) |
| capex_per_gw_blended ($B/GW) | latest build | 32.6 | 2026-10-17 | [ARK chart via Kyle Reidhead (X)](https://x.com/kylereidhead/status/2111464762580377885) W-030 | M/E | 36 [46–32.6] | -3.4 (-9%) |
| capex_per_gw_blended ($B/GW) | mgmt | 35 | 2026-11-06 | [Baron Capital YouTube, Musk-Baron fireside chat…](https://www.youtube.com/watch?v=ir-DFO_5yPw) W-080 | M/A | 36 [46–32.6] | -1 (-3%) |
| capex_per_gw_added_q3 ($B/GW) | Q3-26 | 54.8 | 2026-10-20 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | L/E | 36 [46–32.6] | +18.8 (+52%) |
| build_time_per_gw (months) | mgmt claim | 8–9 | 2026-11-06 | [Baron Capital YouTube (ir-DFO_5yPw), posted 13…](https://www.youtube.com/watch?v=ir-DFO_5yPw) W-109 | L/E |  |  |
| gas_power_legal_risk (text) | 2026 | NAACP CAA suit proceeds; MDEQ notices | 2026-10-30 | [CNBC, 31 Oct 2026](https://www.cnbc.com/2026/10/31/xai-naacp-clean-air-act-lawsuit-dismissal.html) W-061 | M/A |  |  |
| power_contracts (MW) | n/a | **n/d** | 2026-11-12 | [Digital Watch, 10 Nov 2026](https://dig.watch/updates/mississippi-cites-spacexai-stormwater-violations) W-094 | L/A |  |  |

## Orbital data centres (Starmind)

| Metric (unit) | Period | Latest | As of | Source | Cred/Type | v11 base [bear–bull] | Gap |
|---|---|---|---|---|---|---|---|
| fcc_authorized_satellites (sats) | 2026 | 1,000,000 | 2026-11-25 | [CNBC / NBC News / Reuters on FCC authorisation…](https://www.cnbc.com/2026/11/25/spacex-fcc-satellite-approval.html) W-134 | H/A |  |  |
| fcc_milestone_deployment_start (date) | 2033-11 | 2033-11 | 2026-11-25 | [CNBC / NBC News / Reuters on FCC authorisation…](https://www.cnbc.com/2026/11/25/spacex-fcc-satellite-approval.html) W-134 | H/A |  |  |
| fcc_milestone_cumulative_sats (sats) | 2038-11 | 500,000 | 2026-11-25 | [CNBC / NBC News / Reuters on FCC authorisation…](https://www.cnbc.com/2026/11/25/spacex-fcc-satellite-approval.html) W-134 | H/A |  |  |
| sat_power_peak_kw (kW/sat) | AI1 | 250 | 2026-06-08 | [SpaceX Starmind page / Tom's Hardware (Gigasat…](https://www.spacex.com/spacexai/starmind) W-008 | M/A |  |  |
| sat_power_avg_kw (kW/sat) | AI1 | 175 | 2026-06-08 | [SpaceX Starmind page / SINGULUS release via Int…](https://www.spacex.com/spacexai/starmind) W-089 | M/A |  |  |
| fcc_2035_milestone_implied_gw (GW) | 2035 | 17.5 (17.5–25) | 2026-11-27 | Dialectic calc from FCC authorisation (W-134) a… W-134 | L/E | 3.614 [1.084–3.682] | +13.89 (+384%) † |
| first_starmind_launch (text) | 2027 | Q3 2027 (Musk guess) | 2026-11-06 | [Baron Capital YouTube, Musk-Baron fireside chat…](https://www.youtube.com/watch?v=ir-DFO_5yPw) W-080 | M/G |  |  |
| odc_gw_scale_year (year) | 2029 | 2029 | 2026-11-17 | [Stocktwits on CFO Bret Johnsen at TomorrowX Sum…](https://stocktwits.com/news-articles/markets/equity/space-x-to-self-fund-majority-of-compute-expansion-cfo-says-as-bond-sale-for-ai-chips-reportedly-nears/cNbXjL9R9hL) W-110 | M/G | 2030 | -1 |
| gigasat_factory (text) | 2027 | Bastrop TX, ~11M sq ft; 'as soon as late 2027'; Musk target 1 GW/yr | 2026-06-08 | [Tom's Hardware on SpaceX Gigasat factory](https://www.tomshardware.com/tech-industry/big-tech/spacex-unveils-11-million-square-foot-gigasat-factory-a-new-manufacturing-facility-for-space-based-data-centers-aims-for-1-gw-year-of-space-ai-compute-by-late-2027-from-its-satellites) W-008 | M/G |  |  |
| solar_cell_line_value (EUR M) | H1-27 | 60 | 2026-11-10 | [Interesting Engineering, 10 Nov 2026](https://interestingengineering.com/energy/spacex-singulus-hjt-solar-cell-production-line) W-089 | M/A |  |  |
| mw_per_starship_flight (MW/flight) | 2028 | 10–25 | 2026-10-30 | Shaun Maguire model (30 Oct) and Raymond James,… W-015 | L/E | 25 [10–25] | -15 (-60%) … 0 |
| ark_levelized_cost_orbital ($B/usable IT GW-yr) | 2026 | 19.2 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_orbital ($B/usable IT GW-yr) | 2028 | 12.6 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_orbital ($B/usable IT GW-yr) | 2030 | 6.7 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_orbital ($B/usable IT GW-yr) | 2033 | 5.3 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_orbital ($B/usable IT GW-yr) | 2036 | 4.8 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_spacex_terrestrial ($B/usable IT GW-yr) | 2026 | 6.4 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_spacex_terrestrial ($B/usable IT GW-yr) | 2028 | 8.2 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_spacex_terrestrial ($B/usable IT GW-yr) | 2030 | 9.7 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_spacex_terrestrial ($B/usable IT GW-yr) | 2036 | 12 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_industry_terrestrial ($B/usable IT GW-yr) | 2026 | 9.7 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_industry_terrestrial ($B/usable IT GW-yr) | 2028 | 12.5 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_industry_terrestrial ($B/usable IT GW-yr) | 2030 | 14.9 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_levelized_cost_industry_terrestrial ($B/usable IT GW-yr) | 2036 | 18.7 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E |  |  |
| ark_chip_life_years (years) | 2026 | 10 | 2026-11-24 | [Brett Winton (ARK Invest) on X, 24 Nov 2026](https://x.com/wintonARK/status/2125354603579650198) W-133 | M/E | 5 | +5 (+100%) |
| competitor_odc_milestone (text) | 2029 | Google Suncatcher on New Glenn, Q1 2029 | 2026-11-19 | [Tickline space digest, 19 Nov](https://tickline.news/digest/2026-11-19-space.html) W-117 | M/G |  |  |
| mesh_optical_acquisition (text) | 2026 | FTC early termination of HSR review | 2026-11-24 | [AK&M, 25 Nov (citing FTC early-termination noti…](https://www.akm.ru/eng/news/us-regulator-approves-deal-between-spacex-and-mesh-startup-/) W-132 | M/A |  |  |

## Starshield/government

| Metric (unit) | Period | Latest | As of | Source | Cred/Type | v11 base [bear–bull] | Gap |
|---|---|---|---|---|---|---|---|
| gov_share_of_revenue (%) | Q4-26 | 10% | 2026-11-08 | [Stocktwits on Musk X post, 9 Nov 2026](https://stocktwits.com/news-articles/markets/equity/elon-musk-california-taxes-axe-spacex-govt-deals-analysts-political-dip-buy/cNGrT3TR9e9) W-085 | M/G |  |  |
| gov_share_of_revenue (%) | Q4-27 | 5% | 2026-11-08 | [Stocktwits on Musk X post, 9 Nov 2026](https://stocktwits.com/news-articles/markets/equity/elon-musk-california-taxes-axe-spacex-govt-deals-analysts-political-dip-buy/cNGrT3TR9e9) W-085 | M/G |  |  |
| enterprise_gov_revenue ($M) | Q3-26 | 2,127 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| starshield_revenue ($M) | Q3-26 | **n/d** | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| sdn_backbone_award ($B) | 2026 | 2.29 | 2026-05-31 | [SpaceNews $2.29B SDN award (May 2026), as cited…](https://arstechnica.com/space/2026/11/incoming-house-chair-threatens-spacex-funding-over-ukraine-controversy/) W-124 | M/A |  |  |
| nssl_phase3_lane2_award ($B) | 2025 | 5.92 | 2025-04-30 | [GovConWire on NSSL Phase 3 Lane 2](https://www.govconwire.com/articles/spacex-ula-blue-origin-space-force-nssl) W-111 | H/A |  |  |
| nssl_missions_signed_q3 (missions) | Q3-26 | 18 | 2026-10-20 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| nss_launches_ytd (launches) | 2026 | 15 | 2026-11-11 | [SpaceNews, 11 Nov 2026 (USSF-627, SDA study); M…](https://spacenews.com/spacex-to-study-options-to-bridge-commercial-and-military-satellite-networks/) W-096 | M/A | 13 [10–16] | +2 (+15%) |
| sda_laser_study_award ($M) | 2026 | 9.9 | 2026-11-11 | [SpaceNews, 11 Nov 2026](https://spacenews.com/spacex-to-study-options-to-bridge-commercial-and-military-satellite-networks/) W-096 | H/A |  |  |
| afrl_rocket_cargo_contract ($M) | 2022-2027 | 102 | 2022-01-01 | [SpaceNews, 26 Oct 2026](https://spacenews.com/air-force-recovers-experimental-military-cargo-from-spacex-starfall-capsule/) W-045 | M/A |  |  |
| nasa_clps2_ceiling ($B) | 2026 | 10 | 2026-11-07 | [TeslaNorth on NASA selection, 8 Nov 2026](https://teslanorth.com/2026/11/08/nasa-spacex-starship-moon-communications-2028/) W-083 | M/A |  |  |
| golden_dome_scale ($B) | decade | 175 | 2026-05-31 | Dialectic v11 model, Starshield-UPDATED tab sou… | L/G |  |  |

## Capex/financing

| Metric (unit) | Period | Latest | As of | Source | Cred/Type | v11 base [bear–bull] | Gap |
|---|---|---|---|---|---|---|---|
| capex_total ($B) | Q3-26 | 19.59 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| capex_total ($B) | 9M-26 | 48.07 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| capex_total ($B) | Q4-26 | 35–40 | 2026-10-23 | [Yahoo Finance / Brian Sozzi summarizing JPMorga…](https://finance.yahoo.com/technology/article/spacex-wont-follow-metas-playbook-to-fund-its-ai-build-out-jpmorgan-says-125123988.html) W-006 | M/G | 37.5 | -2.5 (-7%) … +2.5 (+7%) |
| capex_total ($B) | 2027 | 473 | 2026-11-01 | [CNBC: PhillipCapital double-upgrades SPCX to Bu…](https://www.cnbc.com/2026/10/23/spacex-double-upgraded-by-phillipcapital.html) W-015 | L/E | 275.4 [225.4–327.4] | +197.6 (+72%) |
| capex_si ($B) | Q3-26 | 16.44 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| capex_space ($B) | Q3-26 | 1.606 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| capex_connectivity ($B) | Q3-26 | 1.543 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| capex_plan_2026_30 ($B) | 2026-30 | 975 (959–975) | 2026-11-06 | [Dialectic v11 changelog (6 Nov 2026), Q3 WORKIN…](https://docs.google.com/spreadsheets/d/1nZf3i6RGh0V0M1x2qJFH8APPjFbGy0r87g_sT9bZK4E/edit) | M/R |  |  |
| cellular_ma_provision ($B) | 2027-30 | 200 | 2026-11-06 | [Dialectic v11 changelog (6 Nov 2026)](https://docs.google.com/spreadsheets/d/1nZf3i6RGh0V0M1x2qJFH8APPjFbGy0r87g_sT9bZK4E/edit) | M/R |  |  |
| cash_and_securities ($B) | Q3-26 | 89.86 | 2026-09-30 | [SpaceX 10-Q for quarter ended 30 Sep 2026 (SEC)](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/spcx-20260930.htm) W-123 | H/A |  |  |
| total_debt_principal ($B) | Q3-26 | 38.01 | 2026-09-30 | [SpaceX 10-Q for quarter ended 30 Sep 2026 (SEC)](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/spcx-20260930.htm) W-123 | H/A |  |  |
| net_cash ($B) | Q3-26 | 50.87 | 2026-09-30 | [SpaceX 10-Q for quarter ended 30 Sep 2026 (SEC)](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/spcx-20260930.htm) W-123 | H/A | 51.02 | -0.154 |
| existing_debt_weighted_coupon (%) | Q3-26 | 5.85% | 2026-09-30 | [SpaceX 10-Q for quarter ended 30 Sep 2026 (SEC)](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/spcx-20260930.htm) W-123 | H/A | 5.86% | -0.005pp |
| interest_expense ($M) | Q3-26 | 675 | 2026-09-30 | [SpaceX 10-Q for quarter ended 30 Sep 2026 (SEC)](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066880/spcx-20260930.htm) W-123 | H/A |  |  |
| saturn_class_a3_yield (%) | Nov-26 | 8.26% | 2026-11-19 | [Bloomberg via The Edge Malaysia, 20 Nov](https://theedgemalaysia.com/node/826632) W-115 | H/A | 8% | +0.259pp |
| saturn_bonds_priced ($B) | Nov-26 | 32.08 | 2026-11-19 | [Bloomberg via The Edge Malaysia, 20 Nov](https://theedgemalaysia.com/node/826632) W-115 | H/A |  |  |
| saturn_package_headline ($B) | Nov-26 | 44 | 2026-11-20 | [Sawyer Merritt on X (20 Nov) via warehouse W-12…](https://www.ifre.com/bonds/2516177/priced-saturn-funding-trust-us32.08bn-3-part-first-priority-secured-offering) W-122 | M/A | 40 | +4 (+10%) |
| apollo_lease_commitment ($B) | Oct-26 | 40 | 2026-10-26 | [CNBC, 26 Oct 2026: SpaceX closes $40B debt deal…](https://www.cnbc.com/2026/10/26/spacex-closes-40-billion-debt-deal-for-ai-chips-elon-musk-.html) W-006 | H/A | 40 | 0 |
| cds_5y (bp) | 2026-11-05 | 284 | 2026-11-05 | Dialectic sentiment history (/workspace/sentime… | M/A |  |  |
| credit_rating_fitch (text) | Oct-26 | BBB+ (affirmed) | 2026-10-28 | [Fitch Ratings, 28 Oct 2026](https://www.fitchratings.com/research/corporate-finance/spacexs-bbb-rating-unchanged-by-gpu-lease-transaction-28-10-2026) W-050 | H/A |  |  |
| revenue_total ($B) | Q3-26 | 14.57 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| revenue_guidance ($B) | Q1-27 | 33–37 | 2026-10-20 | [SpaceX Q3-26 earnings call transcript (20 Oct 2…](https://singjupost.com/transcript-spacex-spcx-q3-2026-earnings-call/) W-034 | H/G | 36 [34–37.6] | -3 (-8%) … +1 (+3%) |
| revenue_guidance ($B) | Q4-26 | 24.8 | 2026-11-06 | [Baron Capital YouTube, Musk-Baron fireside chat…](https://www.youtube.com/watch?v=ir-DFO_5yPw) W-109 | M/G | 20.89 [18.73–22.17] | +3.91 (+19%) |
| arr_target ($B) | Dec-26 | 100 | 2026-10-20 | [SpaceX Q3-26 earnings call transcript (20 Oct 2…](https://singjupost.com/transcript-spacex-spcx-q3-2026-earnings-call/) W-034 | H/G |  |  |
| arr_target ($B) | Dec-27 | 500 | 2026-11-06 | [Baron Capital YouTube, Musk-Baron fireside chat…](https://www.youtube.com/watch?v=ir-DFO_5yPw) W-109 | L/G |  |  |
| self_funding (text) | 2027 | 'a large portion' funded by operating cash flow | 2026-11-17 | [Stocktwits on CFO Johnsen, 17 Nov 2026](https://stocktwits.com/news-articles/markets/equity/space-x-to-self-fund-majority-of-compute-expansion-cfo-says-as-bond-sale-for-ai-chips-reportedly-nears/cNbXjL9R9hL) W-110 | M/G |  |  |

## Share count

| Metric (unit) | Period | Latest | As of | Source | Cred/Type | v11 base [bear–bull] | Gap |
|---|---|---|---|---|---|---|---|
| shares_outstanding_basic (M) | Q3-26 | 13,579 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | M/A |  |  |
| fully_diluted_shares (M) | Q2-26 | 13,740 | 2026-06-30 | [Dialectic memo baseline (warehouse.json memo_ba…](https://spacex.dialectic.com) | M/A |  |  |
| cursor_s8_plan_shares (M) | 2026 | 71.05 | 2026-10-22 | [SEC Form S-8, filed 22 Oct 2026](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066903/spacex-cursorformsx8.htm) W-049 | H/A | 71.05 | 0 |
| trump_accounts_new_shares (M) | Dec-26 | 0–70 | 2026-11-25 | [SpaceX IR release, 25 Nov](https://ir.spacex.com/updates/releases-details/2026/SpaceX-to-Invest-in-the-Next-Generation-of-Americans-2026-r_LYQ5cH94/) W-136 | H/G | 0 | 0 … +70 |
| musk_gift_shares (M) | 2027 | 72 | 2026-10-19 | [Elon Musk on X (19 Oct, 07:52 UTC)](https://x.com/elonmusk/status/2112089556615123114) W-033 | M/G |  |  |
| lockup_release (M) | 2026-10-22 | 1,314 | 2026-10-23 | [SpaceX @SpaceX, 16 Oct 2026 08:32 ET](https://x.com/SpaceX/status/2111072697690317011) W-027 | H/A |  |  |
| lockup_release (M) | 2026-12-08 | 784–798 | 2026-10-23 | [CNBC: PhillipCapital double-upgrades SPCX to Bu…](https://www.cnbc.com/2026/10/23/spacex-double-upgraded-by-phillipcapital.html) W-015 | M/G |  |  |
| lockup_release (M) | 2027-03-18 | 176 | 2026-10-23 | [CNBC: PhillipCapital double-upgrades SPCX to Bu…](https://www.cnbc.com/2026/10/23/spacex-double-upgraded-by-phillipcapital.html) W-015 | M/G |  |  |
| free_float_share (%) | Nov-26 | 33% | 2026-11-06 | [GMT Eight summary of Goldman note, 9 Nov 2026](https://www.gmt8press.com/content/detail/449618) W-084 | M/E |  |  |
| short_interest (M) | Nov-26 | 141.1 | 2026-11-16 | [Seeking Alpha, Nvidia 13F](https://seekingalpha.com/news/4673442-nvidia-boosts-spacex-stake-cuts-intel-holding-by-25-in-q3) W-107 | M/A |  |  |
| strategic_holdings (M) | Q3-26 | 555 | 2026-09-30 | [Seeking Alpha, Nvidia 13F](https://seekingalpha.com/news/4673442-nvidia-boosts-spacex-stake-cuts-intel-holding-by-25-in-q3) W-107 | H/A |  |  |
| spcx_close ($/share) | 2026-11-25 | 127.4 | 2026-11-25 | [StockAnalysis SPCX history](https://stockanalysis.com/stocks/spcx/history/) | H/A | 134.7 | -7.28 (-5%) |

## Cursor/Grok (SI products)

| Metric (unit) | Period | Latest | As of | Source | Cred/Type | v11 base [bear–bull] | Gap |
|---|---|---|---|---|---|---|---|
| grok_mau (M) | Q1-26 | 117 | 2026-03-31 | [RhinoRank Grok AI statistics report, Nov 2026 (…](https://www.rhinorank.io/blog/grok-ai-stats/) | H/A |  |  |
| paid_subscribers_total (M) | Q1-26 | 6.3 | 2026-03-31 | [RhinoRank Grok AI statistics report, Nov 2026 (…](https://www.rhinorank.io/blog/grok-ai-stats/) | H/A | 6.3 [5.5–8] | 0 |
| supergrok_subscribers (M) | Q1-26 | 1.9 | 2026-03-31 | [RhinoRank Grok AI statistics report, Nov 2026 (…](https://www.rhinorank.io/blog/grok-ai-stats/) | H/A |  |  |
| grok_bot_paid_weekly_users (M) | Oct-26 | 0.8 | 2026-10-06 | [SpaceX Q3-26 earnings call transcript (20 Oct 2…](https://singjupost.com/transcript-spacex-spcx-q3-2026-earnings-call/) W-035 | M/A |  |  |
| enterprise_1m_customers_growth (%) | Q3-26 | 50% | 2026-10-20 | [SpaceX Q3-26 earnings call transcript (20 Oct 2…](https://singjupost.com/transcript-spacex-spcx-q3-2026-earnings-call/) W-035 | M/A |  |  |
| cursor_revenue_in_quarter ($M) | Q3-26 | 608 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| cursor_annualized_revenue ($B) | 2026 | 4.7 | 2026-09-30 | [Longbridge, SpaceX Q3 analysis](https://longbridge.com/en/dolphin/post/44451710) W-034 | M/A | 4 [3–4.5] | +0.7 (+18%) |
| cursor_annualized_revenue ($B) | Jun-26 | 4 | 2026-06-08 | [Forbes, Cursor hits $4B annualized revenue](https://www.forbes.com/sites/richardnieva/2026/06/08/cursor-4-billion-annualized-revenue/) | M/A |  |  |
| cursor_paid_users (M) | Jun-26 | 1 | 2026-06-08 | [Consumer Tech Wire (user count); Bloomberg 21 M…](https://consumertechwire.com/news/ai-coding-tools-cursor-passes-1m-users/) | L/A | 0.36 | +0.64 (+178%) † |
| model_release (date) | Grok 4.6 | Grok 4.6 | 2026-08-12 | [x.ai / OpenRouter / Longbridge (see notes)](https://x.ai/news/grok-4-7) | M/A |  |  |
| model_release (date) | Grok 4.7 | Grok 4.7 | 2026-09-21 | [x.ai / OpenRouter / Longbridge (see notes)](https://x.ai/news/grok-4-7) | M/A |  |  |
| model_release (date) | Grok Voice 3.0 | Grok Voice 3.0 | 2026-10-14 | [x.ai / OpenRouter / Longbridge (see notes)](https://x.ai/news/grok-4-7) W-032 | M/A |  |  |
| model_release (date) | Grok Bot (agent) | Grok Bot (agent) | 2026-08-31 | [x.ai / OpenRouter / Longbridge (see notes)](https://x.ai/news/grok-4-7) | M/A |  |  |
| model_release (date) | Grok 5 | Grok 5: no announced date | 2026-11-26 | [OpenRouter / prediction-market note](https://openrouter.ai/x-ai/grok-4.7) | L/G |  |  |
| api_tokens_per_day (B tokens/day) | 2026-11-25 | 27.6 | 2026-11-25 | [Vantage OpenRouter economics, x-ai/grok-4.7](https://routers.vantage.sh/models/664) | M/A |  |  |
| compute_allocated_gw (GW) | Q3-26 | 0.85 | 2026-10-20 | [SpaceX Q3-26 earnings call transcript (20 Oct 2…](https://singjupost.com/transcript-spacex-spcx-q3-2026-earnings-call/) W-034 | L/E | 1.035 [1.1–1.08] | -0.185 (-18%) † |
| serving_cost_signal (text) | Nov-26 | cost 'unsustainably high relative to revenue' | 2026-11-02 | [TechCrunch, 2 Nov 2026](https://techcrunch.com/2026/11/02/elon-musk-throttles-grok-bot-limits-due-to-unsustainably-high-costs/) W-067 | M/A |  |  |
| agent_pull_requests_per_month (PRs) | Oct-26 | 11,000 | 2026-11-13 | [Investing.com (The Information), 13 Nov 2026](https://www.investing.com/news/stock-market-news/musks-ai-group-lays-off-60-staffers-from-grok-video-unit-the-information-reports-5025776) W-106 | L/A |  |  |

## x.com

| Metric (unit) | Period | Latest | As of | Source | Cred/Type | v11 base [bear–bull] | Gap |
|---|---|---|---|---|---|---|---|
| mau_x_and_grok_combined (M) | Q1-26 | 550 | 2026-03-31 | [RhinoRank Grok AI statistics report, Nov 2026 (…](https://www.rhinorank.io/blog/grok-ai-stats/) | H/A |  |  |
| posts_per_day (M) | 2026 | 350 | 2026-08-04 | [Lex / Fintech Futurists, citing SpaceX S-1](https://lex.substack.com/p/fintech-can-elon-musk-convert-550mm) | M/A |  |  |
| dau (M) | Q3-26 | **n/d** | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) | H/A |  |  |
| time_spent_per_user (minutes/day) | Q3-26 | **n/d** | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) | H/A |  |  |
| advertising_revenue ($M) | Q3-26 | 538 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A |  |  |
| advertising_revenue_ytd ($M) | 2026 | 1,248 | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | H/A | 1,500 [1,200–1,800] | -252 (-17%) † |
| advertising_revenue_fy_est ($M) | 2026 | 1,591–1,786 | 2026-11-27 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) W-034 | M/E | 1,500 [1,200–1,800] | +91 (+6%) … +286 (+19%) |
| premium_subscribers (M) | Q1-26 | 4.4 | 2026-03-31 | [RhinoRank Grok AI statistics report, Nov 2026 (…](https://www.rhinorank.io/blog/grok-ai-stats/) | H/A |  |  |
| subscription_revenue_growth_2025 ($M) | 2025 | 365 | 2026-08-04 | [Lex / Fintech Futurists, citing SpaceX S-1](https://lex.substack.com/p/fintech-can-elon-musk-convert-550mm) | M/A |  |  |
| subscription_bundle (text) | Oct-26 | X Subscription: $0/$8/$30/$100/$200 per month | 2026-10-12 | [@SpaceXSI announcement, 12 Oct 23:08 UTC](https://x.com/SpaceXSI/status/2109783335296008414) W-021 | H/A |  |  |
| data_licensing_revenue ($M) | Q3-26 | **n/d** | 2026-09-30 | [SpaceX Q3-26 results release, SEC 8-K Ex.99.1 (…](https://www.sec.gov/Archives/edgar/data/1181412/000162828026066482/spaceexplorationtechnologi.htm) | H/A |  |  |

## X Money

| Metric (unit) | Period | Latest | As of | Source | Cred/Type | v11 base [bear–bull] | Gap |
|---|---|---|---|---|---|---|---|
| launch_milestone (date) | beta | Beta to a subset of Premium+ users | 2026-06-25 | [Bloomberg, 25 Jun 2026](https://www.bloomberg.com/news/articles/2026-06-25/musk-starts-expanding-x-payments-to-more-users-after-delay) | M/A |  |  |
| launch_milestone (date) | US Premium | Rolled out to all US Premium and Premium+ subscribers (invite-style access) | 2026-07-27 | [Business Standard / AP / USA Today (27-31 Jul 2…](https://www.business-standard.com/world-news/elon-musk-x-money-launched-for-premium-x-users-across-most-us-states-what-to-know-126072801004_1.html) | H/A |  |  |
| launch_milestone (date) | most users | Open to most US X users incl. non-subscribers (phased) | 2026-11-02 | [DansDeals, 2 Nov 2026](https://www.dansdeals.com/points-travel/bank-accounts/x-money-offering-up-to-6-apy-now-open-to-most-x-accounts/) | L/A |  |  |
| licensed_states (states) | Jul-26 | 41 | 2026-07-28 | [Business Standard / Wise / Ledger Drift](https://wise.com/us/blog/what-is-x-money) | M/A |  |  |
| apy (%) | Nov-26 | 6% | 2026-11-02 | [DansDeals, 2 Nov 2026; Ledger Drift 11 Nov](https://www.dansdeals.com/points-travel/bank-accounts/x-money-offering-up-to-6-apy-now-open-to-most-x-accounts/) | M/A |  |  |
| card_cashback (%) | Nov-26 | 3% | 2026-11-02 | [DansDeals, 2 Nov 2026](https://www.dansdeals.com/points-travel/bank-accounts/x-money-offering-up-to-6-apy-now-open-to-most-x-accounts/) | M/A |  |  |
| eligible_base_premium_subscribers (M) | launch | 4.4 | 2026-03-31 | [RhinoRank Grok AI statistics report, Nov 2026 (…](https://www.rhinorank.io/blog/grok-ai-stats/) | M/E |  |  |
| users (M) | 2026 | **n/d** | 2026-11-26 | [Searches 27 Nov 2026 (AP, Bloomberg, American B…](https://apnews.com/article/elon-musk-x-money-cross-river-payments-0bb86f98e0747757992bc8f435f7014e) | H/A |  |  |

## v11 drivers with no tracked input row

| Business unit | Driver | Period | v11 base [bear–bull] | Note |
|---|---|---|---|---|
| Starlink | starlink_mobile_direct_subscribers | YE28 | 15 [7.5–22] | Service on Mobile V2 + new spectrum "early 2028". Base 35M 2029, 55M 2030. No tracked input yet. |
| Terrestrial compute (Colossus/Saturn) | internal_monetisation_per_gw_yr | Q4-26 | 9 | Q3 actual ~$9B/GW-yr; rises to $13B in 2027 (base). No tracked input yet. |
| Cursor/Grok (SI products) | grok_revenue_2026 | 2026 | 2,000 [1,500–2,500] | Base 6.3M x $26/mo. No standalone Grok revenue disclosed; no tracked input. |
| x.com | subscription_revenue_2026 | 2026 | 200 [150–1,000] | No tracked input (subscription revenue not split by SpaceX). |
| X Money | xmoney_revenue | 2026 | 0 | v11 has NO X Money revenue line; the tab is titled XPlatform: X.com + XMoney but models ads, subscriptions, data licensing only. |

## Not disclosed / no good source (placeholders in `inputs.csv`)

- **Starlink / enterprise_subscribers** (Q3-26): Company says only "hundreds of thousands of additional enterprise subscribers"; no number, so no value recorded. See gap list.
- **Starlink / terrestrial_cell_sites_planned** (2027): Qualcomm Dragonwing: "tens of thousands" of new US cell sites, rollout from 2027; no count or value. Bloomberg: talks for access to >=80,000 sites (W-037). EchoStar Boost 7.38M subs (W-065).
- **Starlink / terminal_production** (Q3-26): Only qualitative: V5 kit production ramped, inventory constraints eased (CFO). NO number disclosed.
- **Launch / starship_production_rate** (Nov-26): SpaceX claim (unverified): 1 ship every 2 weeks, 1 booster every 4 weeks.
- **Terrestrial compute (Colossus/Saturn) / power_contracts** (n/a): NO contracted-MW figure disclosed for Memphis/Southaven (gas turbines + utility). See gap list.
- **Starshield/government / starshield_revenue** (Q3-26): NOT DISCLOSED by SpaceX. v11 base FY26 Starshield $4.45B is a Dialectic build (SDA missions + NRO services + Golden Dome/allied + subscription).
- **x.com / dau** (Q3-26): NOT DISCLOSED. No DAU, time-spent or engagement metric in the 8-K, 10-Q or prospectus text read.
- **x.com / time_spent_per_user** (Q3-26): NOT DISCLOSED (no source).
- **x.com / data_licensing_revenue** (Q3-26): NOT DISCLOSED (v11 base $500M is a Dialectic estimate).
- **X Money / users** (2026): NOT DISCLOSED. No account, funded-account, card-holder, deposit or payment-volume figure reported by X/SpaceX or the press as of 27 Nov.
