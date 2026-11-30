# System Map: Data Transparency

A single web page (`index.html`, "You Are Being Watched") that reads what a visitor's browser and device give away, runs it through a rule-based inference engine, and reflects it back as a written profile. Status as of 2026-11-30.

---

## 1. Flowchart

![System map](system-map.png)

Solid lines run every time someone visits. Dashed lines happen only while building, or are planned. The editable source is `system-map.svg`.

---

## 2. What comes in, what handles it, what changes, what goes out

| Stage | What | Details |
|---|---|---|
| **Comes in** | Passive signals (read silently on load) | User agent and client hints, languages, time zone and locale, screen geometry and display preferences, CPU threads, memory, GPU, battery, connection, fonts, voices, media device counts, canvas and audio fingerprints, storage quota, ad-blocker and privacy-browser tells (`data-audit.md` §1–2) |
| | Behavioural signals (while reading) | Mouse path and hesitation, scroll speed, reading time per section, idle time, tab switches, text copied, window resizes, device motion (`data-audit.md` §3) |
| | Network data | Public IP, city, region, ZIP, coordinates, time zone, network ID (ASN), provider name, from country.is |
| | Area data | Census ACS 2020–2024 by ZIP (median income, rent, home ownership, language at home, industry, earnings by industry) and the 11 states requiring GPC, bundled in `data/` and loaded only for US connections |
| **Handles it** | Recorders | `X` (passive), `B` (behavioural), `N` (network), `Z` (area data), `simGA` (what Google Analytics *would* have been sent, kept locally) |
| | Inference engine | Tier 1 rules (1–3 signals → one statement), Tier 2 threshold conclusions (several independent signals → a bolder claim), round 2 additions, then an assembly step that orders, caps and de-duplicates (`inference-map.md`) |
| **Changes** | Raw values → statements → conclusions | Numbers and flags become plain sentences about the person (e.g. provider + ZIP income → income band; phone model + language → likely origin), each paragraph closing with what it means and who uses this kind of data |
| **Goes out** | To the visitor | The written profile (time → location → provider → hardware → everything else), a live line that updates as they read, and the explanatory Parts 1–3 |
| | Off the device | Only the request to country.is (which carries the visitor's IP) and the request to Google Fonts. Nothing is written to a server, `localStorage` or IndexedDB; recorders live in page memory and the four cookies end with the session |

---

## 3. Where each piece runs

| Piece | Runs on | Notes |
|---|---|---|
| Signal collection (browser APIs) | Visitor's **device** and **browser** | Hardware and sensors are read through the browser; no permission prompts are used except motion on iOS |
| Recorders, cookies, inference engine, page output | Visitor's **browser** | All inference is local, in the page's JavaScript |
| `index.html` and `data/` | **Server** (static host) | Currently previewed from a local server on your computer; the data files need to be served, not opened from disk |
| IP lookup | **Provider**: country.is | Open source, says it keeps no request logs, not a data broker; uses MaxMind GeoLite2 data on its own server, so IPs don't reach MaxMind |
| Fonts | **Provider**: Google Fonts | Loaded by the page's stylesheet |
| Census and GPC data | **Provider** at build time only | Downloaded once from the Census Bureau and legal sources; no visitor data is sent to use it |
| Claude Code, test runner, local preview | **Your computer** | Build-time tools only |

---

## 4. Where a model runs

**Only while building.** Claude (via Claude Code) researched sources, designed the rules, wrote the code and drafted the copy, with each change confirmed by the author (`claude-devlog.md`).

**Never while someone uses the page.** The engine is rule-based: every sentence is pre-written and triggered by real data from the visitor. No AI model is called, and no visitor data is sent to one.

---

## 5. What exists now, and what is planned

### Exists now
- The page with Parts 1–3, collecting passive, behavioural and network signals
- Recorders `X`, `B`, `N`, `Z` and `simGA`, page memory only
- IP lookup through country.is (collected and used by the engine; not yet shown as raw data)
- Bundled Census ZIP and GPC datasets
- The rule-based inference engine: Tier 1, Tier 2 and round 2 rules; copy steps 1–3 done (redundancy cut, structure and order, impact)
- Test bed: 30 made-up visitors run outside the browser (`tests/`), every rule fired
- Four session cookies, no persistence across visits
- Live log panel, hidden but still running underneath

### Stage 1 · Finalize the engine (current)
- **Test phase:** the author reviews and edits `tests/results.md`; profiles are long and some sentences repeat across visitors (ICE, Mobilewalla, Google)
- **Final pass on opening and closing sentences:** one closing "what this means" per paragraph
- Revisit the caps (at most 2 weak statements, 2 targeting sentences per rule) and the three allowed targeting sentences if profiles run long
- Stashed: "how few share your setup" (a "no more than 1 in N" figure)
- Dialogue depth: more line options for finer differences between hardware setups

### Stage 2 · Finalize content and content sections
- **Minors explainer** (priority): what could be collected about minors, and that the page chose not to
- Part Three content pass, including reproductive health as explanatory content
- Tone: move the remaining sections to neutral language that lets the data do the alarming (only the profile has been rewritten so far)
- Simulated tracking: relabel the GA and Meta panels as clearly simulated; add other pixels (TikTok, LinkedIn, Google Ads); show how pixels link a visit to a real account; decide between the visitor's real data and generic examples
- Canvas fingerprint: replace placeholder bar values with a cited figure, a browser-specific incognito claim, possibly raw-pixel hashing

### Stage 3 · Front-end user experience
- Reflect IP data on the page (raw IP, region, continent, provider; codes like "NY" and "NA" spelled out)
- Site structure and formatting
- Outgoing-events sidebar showing what would be sent to third parties
- Bring back the live log panel
- Presenting the findings with impact

### Before going live (hosting)
- Replace country.is with a server function at the host (e.g. a Cloudflare Worker reading `request.cf`), so no extra third party sees visitor IPs
- Reduce the ~9 MB of data loaded for US visitors (trim or lazy-load)
