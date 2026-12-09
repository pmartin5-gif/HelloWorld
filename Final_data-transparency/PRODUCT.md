# Data Transparency: Directions

Loose notes on where this could go.

**Built so far:** a page that reads visitor metadata and reflects it back. A rule-based inference engine (`inference-map.md`) turns the data into plain statements and, when enough independent signals line up, bolder conclusions. The page collects an extended set of passive and behavioral signals (`data-audit.md` §2–3). Google Analytics was removed; its events are recorded locally, never sent, for a future simulation. A test bed of 20 made-up visitors runs the engine outside the browser (`tests/`).

**Worth keeping:** the system is rule-based, with no AI. Every line is pre-written and triggered by real data.

---

## Areas of exploration

### What we can learn (the most interesting area)
- Find more data we can collect from visitors
- Find more inferences we can draw about the user from that data
- **Next steps (agreed 2026-11-24):** (1) IP address collection and reflection, which needs an outside lookup service, so settle the third-party trade-off and the footer's "processing is local" claim first; (2) feed IP data into the inference engine, including city-level location; (3) the deep research step below. Also in `CLAUDE.md` → "Next up."
- **IP address** (collected in devlog 015; recorder `N` in `index.html`, not displayed yet)
  - Lookup via **country.is**: open source, states it keeps no request logs, not a data broker. Location data comes from MaxMind GeoLite2 (MaxMind *is* a registered broker, but lookups run on country.is's server, so visitor IPs never reach MaxMind). ipapi.co was rejected: it logs queried IPs and is a registered data broker.
  - Returns IP, country, region, city, postal code, coordinates (with accuracy radius), time zone, network ID (ASN) and provider/organization name.
  - **When the site is hosted publicly:** switch to option (c), a server function at the host (e.g. a Cloudflare Worker reading `request.cf`), so no extra third party sees visitor IPs. country.is is for development.
  - **Not covered:** VPN, proxy, data-center and mobile-carrier detection. Free services don't offer it; paid ones are mostly data brokers. Possible substitute: an engine rule guessing from the provider name (AWS, known VPN companies, carriers).
  - Footer's "All browser-based processing on this page is local" line removed, since the IP lookup is no longer local.
  - **In the engine (devlog 017):** city/ZIP location, internet provider and type, VPN guess, clock vs. connection mismatch; now shown in the profile. Research step: extend the provider table, and consider ZIP-level Census data (e.g. median income) for bolder conclusions.
- **Inference engine** (built in `index.html`; design in `inference-map.md`)
  - Piecemeal rules (1–3 signals → one statement) plus threshold conclusions for bolder claims, with a light assembly step.
  - Reflections about the visitor only; say nothing where nothing can be inferred (except conspicuous absence from privacy tools).
  - **Research step (later):** an extensive pass to source every claim and fill the `[STAT]` placeholders (currently left out of the displayed text).
  - **Test visitors:** 20 made-up visitors in `tests/personas.json`; run `node tests/run-personas.js` → `tests/results.md`. p05/p06 need updating after the GA removal before the next run.
  - **Explication:** statements now say briefly what the information means where relevant (raised from about 1/10 to 3/10, devlog 013). Unavailable data is never mentioned (e.g. no referrer).
  - **Increase impact (circle back after the research step).** Two levers: (a) how insightful the inferences are, reviewed after research; (b) the language, adjusted later if needed. The user's examples of the target boldness:
    - "…Taken together, you are likely from a lower income bracket, which advertisers flag to target specific products and services to you."
    - "…Your phone's model number marks it as an international version, not one sold by US carriers. This suggests you've immigrated from Mexico to the US in the last 4 years and makes you a target for groups persecuting immigrants."
    - _Flag for research:_ "in the last 4 years" has no supporting signal yet, and the same signals also fit a visitor, a relative's phone or a device bought abroad. Research should support claims like this or reshape them.
  - **Guiding principles (devlog 018):** aim for "how did it know that?" about the person. Common knowledge (sunset) and area facts (ZIP statistics) are never statements on their own; area data only feeds conclusions about the person (income band, rent, home ownership, likely industry). Network type and employer are high-value. "In the last 4 years" could rest on the 2–4 year phone replacement cycle (to verify). Full detail in `inference-map.md`.
- **Bundled datasets (devlogs 030, 037):** Census ACS 2020–2024 by ZIP (income, rent, home ownership, language at home, industry, earnings by industry) and the 11 states requiring GPC, in `data/`; wired into the engine (devlogs 032, 037). IRS income skipped, so the Google Ads tier sentence (M-03) rests on Census income. Maryland was removed from the GPC list after reading its act (honoring the signal is optional there); New Jersey's date confirmed.
  - **Decided (devlog 037): serve the page, don't embed the data.** Browsers block the `data/` fetches when `index.html` is opened from disk (`file://`), so preview it served (e.g. `python3 -m http.server`). **Before going live:** revisit this when finalizing (page weight for US visitors is now ~9 MB of data; consider trimming or lazy loading).
- **Minors (devlog 021):** the page doesn't collect or reflect anything that singles out visitors under 18. **To show visitors:** that this was an option and we chose not to take it, plus what data could be collected about minors and how it's used (Pass A examples in `research-plan.md`: Google estimating age from activity, A-18; 88% of teens owning iPhones, A-15; telling a child from an adult by taps alone, declined). Still allowed: stating a school-district network, and flagging a likely teen only to withhold income readings (A-15).
- **Decision backlog cleared (devlog 037):** dropped T2-K, device age and the ad-click lending sentence; narrowed T2-E to low vision; added a high-end GPU tier; built T2-J's area path; Google Ads tier said once; "in [state]" for networks with no city.
- **Review before building (devlog 027) · Resolved in devlog 035.** Built: school networks in T2-J, the T2-D Spanish-dominance and ICE sentences, M-05, the Parkinson's sentence, Epsilon, the German lending study (in German wording), the lobbying sentence (reworded to a White House source). Still open:
  - **Dropped (devlog 037):** T2-K (no source); the ad-click lending sentence. **Declined:** T2-D's "immigrated in the last N years" timeframe
  - **Reproductive health (R-04):** add to Part Three later as explanatory content
  - **Three targeting sentences allowed for now** on T2-B, Spanish T2-C and T1-27; revisit if profiles run long
- **Revisit after testing (devlog 037):** the caps in `inference-map.md` Part 4 (at most 2 Weak statements per visitor; at most 2 targeting sentences per rule, with the three exceptions)
- **Cookies are memory, not sensing.** The page can only read its own cookies, not other sites'. Their value is memory across visits: visit history, first/last seen and earlier behavior. All of it can be shown back in real time, but only on the same browser.
  - **Resolved (devlog 037):** the page's four cookies are now session cookies (deleted when the browser closes), following the same single-session rule as the local recorders. Removed: the return-visits statement (T1-26) and the simulated GA session count and first-visit event. The Part Two cookie cards and the event log were corrected so they don't claim persistence; the cards explain what a commercial site's version would keep.

### Front-end pass (after the engine; decided in devlog 037)
Deferred until the engine is configured and tested:
- **Minors explainer** (priority): what could be collected about minors and that we chose not to (see "Minors" above)
- **Part Three content pass,** including reproductive health (R-04) as explanatory content
- **Reflect IP data on the page** (raw IP, region, continent, provider; codes like "NY" and "NA" spelled out)
- **Profile order** (`inference-map.md` Part 4, item 5): set in devlog 053, most direct to most abstract (time, location, provider, hardware, everything else); each conclusion sits at its earliest fact.
- **Simulated tracking:** GA and Meta panels presenting simulated data as real; real vs. generic data; showing account linkage (see "Simulated third-party tracking")
- **Canvas fingerprint:** placeholder bar values, browser-specific incognito claim, raw-pixel hashing
- **Tone, structure and the "increase impact" review**
- **Engine copy, in three steps** (devlog 050): (1) cut redundant language, done (050–051); (2) restructure so each paragraph opens with what was collected and closes with one "what this means" sentence, built in 052 with every meaning kept at the end for now (groups over four sentences split into fact and meaning paragraphs); opening and closing sentences decided last, when finalizing the engine; (3) raise impact from 3/10 to 6/10 by tuning only that closing sentence, accepting some loss of accuracy. Phrase it as "profiles like yours were used to…", not "they're targeting you."
  - **Tone target: 7–8/10** (set by `tests/impact-tests.md`, devlog 055).
  - **Inference direction** (devlog 056): impact comes from the inferences more than the language. Aim for level 5–6 on the inference scale: broker and ad-system labels reported as theirs, even when unreliable, plus alarming documented uses. Add how few people share your setup and who buys this kind of data. No repeat-visit inferences (nothing is stored). Sensitive categories framed as the danger and the organizations behind it. A research round comes before engine changes.
  - **Round 2 built** (devlog 058): all candidates from `research-plan.md` §11 except the two below; new sentences at 7–9/10, existing meanings at 7–8/10. Edit after the test phase.
  - **Stashed: "how few share your setup"** (research round 2, E3): no "1 in N" for now. If revisited: method B ("no more than 1 in N" from the rarest setting, with the checker's fixes; needs StatCounter tables, CC BY-SA 3.0, and a licence-checked time-zone map) and/or C (fixed measured rates by device type; Berke et al. 2025, US, 6 in 10 unique). Method A was judged not honest. The fingerprint bars' invented percentages conflict with it (front-end pass).
- **Hosting:** live on GitHub Pages at https://pmartin5-gif.github.io/HelloWorld/data-transparency/ (devlog 098), published by `.github/workflows/pages.yml` on push to `main` (page, `data/`, `fonts/`). Pages can't run server functions, so the IP lookup still goes to country.is from the public site; the switch to a host server function stays open.
- **Live log panel:** hidden for now (devlog 049); the "Live record — logged while you read" corner box still runs underneath. Come back to it.
- **Terminal rebuild (devlog 070):** the front end was rebuilt from scratch from `Data Transparency – Design & Copy Notes.md`; the old page is in `archive/index-v1.html` (the Part One–Three items above refer to it). Full-screen, black, white Courier Prime Regular with a thin outline (devlog 075); Cutive Mono kept as the alternative. Switch with `--font`, weight with `--weight`. Plain, typewriter-like faces preferred; "designed" ones (Plex Mono etc.) rejected (devlog 074); text flush top left with no outer spacing, 80-character lines, ragged right, inside the phone safe area (devlog 073), no decoration. It plays on its own, a plain "Click to continue..." / "Tap to continue..." line between sections (devlog 076), a click finishes the passage, scrolling is locked while text types. Framed sections: everything except the cascade (devlog 086). From the inference on, one typing speed (`SPEED.body`, 45/s) and two cursor blinks between paragraphs (devlogs 085–086). Reduced motion shows each section whole.
  - **To iterate:** pacing (the `SPEED`/`PAUSE` values at the top of the terminal code), the effect on the case figures, framing, all drafted copy (Google, pixels, Facebook history, the ending), the Zuckerberg quote (lines labelled "user_1:", no quotation marks or chat-log heading; devlogs 089–093).
  - **Proofreading note:** the Gaza case line now has an en dash and the caption's em dash close together (devlog 095).
  - **Final step: proofread and fact-check** the whole page, including the design doc's facts (Dobbs $160 timing and sources, ICE figure).

### Showing it with impact
- Find impactful ways to present what we've learned back to the user
- **GA can't reflect individual data back.** What Google infers (location, demographics, cross-device links) stays on Google's side, and its real-time API only reports totals across visitors (and needs a server). GA's value here is showing what gets *sent*, not as a data source. _(GA has since been removed from the site; see the simulated tracking item.)_
- **Persistent sidebar of outgoing events:** shows each event as it would be sent to GA or other third parties. With GA removed, these are simulated events. _(circle back later)_
- **Simulated third-party tracking (pixels and GA)**
  - Show visitors what different tracking pixels (Meta, TikTok, LinkedIn, Google Ads…) collect and send.
  - **GA (removed from the site in devlog 011):** show what the site *would have* sent Google, built from the local recorder (`simGA` in `index.html`), which stores each event as a GA4 request with a simulated client ID. Simulate only what the site would attempt; whether a blocker would have stopped it isn't covered.
  - GA wording: clearly labeled as simulated, e.g. "A site running Google Analytics would have sent Google this when you arrived…", not "sent."
  - The simulated GA client ID resets on every reload. _(Decided in 012: that's fine.)_
  - **Fix later:** the Part Two Google Analytics panel now presents simulated data as real, like the Meta panel.
  - No real pixels connected to the site. Clearly labeled as a simulation.
  - Key point to convey: unlike GA, pixels tie the visit to the person's real account on that platform. _Open question: how best to show this._
  - _Open question:_ simulate with the visitor's real data ("what Meta would have received from you") or with generic examples?
  - Candidate for the outgoing-events sidebar.
  - **Fix later:** the current Meta Pixel panel in Part Two presents simulated data as real (a random "tracking ID" on each load, contradicting the footer). Rework it into the labeled simulation.
- **Revisit the canvas fingerprint** (from devlog 004):
  - The bar's high/low/blocked values (94 / 25 / 5) are placeholders I picked. Consider a published research figure, cited, as the baseline.
  - The incognito claim was removed from the log. It holds in Chrome but not in recent Safari, Firefox or Brave private windows, so if it comes back it should depend on the browser.
  - Consider hashing raw pixels instead of the PNG file, if we want to show the visitor their rendering or how much noise their browser adds.

### Dialogue depth
- Write more line options so the text reflects finer differences between hardware setups

### Tone
- The current language is too on the nose: it's stylized and alarmist enough to feel cartoonish
- Move toward neutral language and let the data itself do the alarming
- The purpose stays the same (making people aware of how much is collected and how it's used); only the voice changes
- Planned over the next couple of passes. _(The profile section was already rewritten to observed, neutral statements in devlogs 009–010; other sections are untouched.)_
- ~~**Fix later:** Part Two says "This page set four cookies," but GA adds at least two more (`_ga`, `_ga_7JHYWRBJ4Z`)~~ **Resolved (devlog 011):** GA removed, so the page now sets exactly four cookies.

### Structure & formatting
- Change the site's structure and formatting (details to come)
