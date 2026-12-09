# Data Transparency: Working Agreement

## Workflow

Prompts are either **questions** or **instructions**.

**Questions:** answer directly. No check-back, no devlog entry.

**Instructions** (anything that changes the codebase or project files):
1. Reflect back what you believe the intention is. Make no changes yet.
2. Iterate on that interpretation until the user confirms it's correct.
3. Execute the confirmed interpretation, and nothing beyond it.
4. Ask whether the execution fulfilled the intention.
5. Record the whole exchange in `claude-devlog.md` (format at the top of that file), including the user's verdict once given.

## Next up (set 2026-11-24, end of first session)

Start here when resuming. First read `PRODUCT.md`, `inference-map.md` (incl. "Implementation notes") and the last few entries of `claude-devlog.md`. Then, in order:

1. **IP address collection and reflection.**
   - ✓ **Collected** (devlog 015): via country.is into recorder `N`, page memory only. Service choice, the later switch to a host server function, and the VPN-detection gap are in `PRODUCT.md` → "IP address". Footer's "processing is local" line removed.
   - ✓ **Reflected** (devlog 070): raw codes in the data cascade; spelled out in the inference readout.
2. ✓ **Feed it into the inference engine** (devlogs 017–018): IP rules T1-31 to T1-34, new Tier 2 conclusions T2-G to T2-I; others marked Planned in `inference-map.md`.
3. ✓ **Deep research step** (devlogs 019–028): Passes A–D and a source check in `research-plan.md` §9; folded into `inference-map.md`; reliable, buildable items built into `index.html`.

**Next, in order (set 2026-11-26):**
1. ✓ **Bundle the ZIP datasets and the state GPC list** (devlog 030), then finish the engine (devlogs 031–037): area rules wired in, Planned items built, the user's review list and decision backlog cleared. Census ACS by ZIP and the GPC list in `data/` (see `data/README.md`).
2. ✓ **User's review list** (devlogs 035, 037).
3. ✓ **Testing complete** (devlogs 041–045): 30 new visitors (v01–v30) with area data (`Z`) from the runner; every rule fired, all targets hit. The user's review led to conclusions for US visitors only, premium iPhones only, wording changes, "without asking" said once, and shorter paragraphs.
4. ✓ **The front-end pass** (`PRODUCT.md` → "Front-end pass"), including reflecting IP data on the page (region and continent arrive as codes). Started with the engine copy, in three steps (`PRODUCT.md` → "Engine copy, in three steps"):
   - ✓ **Step 1, cut redundancy** (devlogs 050–051).
   - ✓ **Step 2, structure and order** (devlogs 052–054): reflections first, all meanings at the end; order time → location → provider → hardware → everything else; conclusions at their earliest fact.
   - ✓ **Step 3, impact** (devlogs 055–058): baseline in `tests/impact-tests.md`; tone target 7–8/10; research round 2 (`research-plan.md` §11) built into the engine (`inference-map.md` Part 3b). `tests/results.md` is current as of 058.
   - **Next: the narrative pass, in rounds** (devlog 062). The user hand-edits whole profiles; Claude works out the patterns, the user confirms them, Claude rebuilds the engine.
     - ✓ **Round 1** (devlog 064): six visitors in `tests/hand-edits-round1.md` (v01, v18, v04, v21, v09, v25); engine rebuilt (`inference-map.md` Part 3c); removed copy in `archive/removed-engine-copy.md`.
     - ✓ **Round 2** (devlog 066): 14 visitors in `tests/hand-edits-round2.md`; engine rebuilt (`inference-map.md` Part 3d); behaviour (T1-27, T1-28) moved out of the engine, recorder `B` kept for a later section. `tests/results.md` current.
     - ✓ **Final round** (devlogs 068–069): the user reviewed all 30 in `tests/hand-edits-final.md`; four edits built into the engine (`inference-map.md` Part 3e). `tests/results.md` current.
     - ✓ Repetition across visitors (devlog 067): resolved by rounds 1–2. No consequence sentence appears in more than 3 of 30 profiles, each limited to best-fit visitors.
   - ✓ **The terminal rebuild** (devlogs 070–106, `PRODUCT.md` → "Terminal rebuild"): new front end from `Data Transparency – Design & Copy Notes.md`; design and pacing iterated; engine fixes from live testing (103); live on GitHub Pages at https://pmartin5-gif.github.io/HelloWorld/data-transparency/ (098, 106).

**Next, in order (set 2026-12-08):**
1. **Deep research, then rewrite the five story sections:** Google, Facebook, ICE, Lavender, reproductive rights. Covers their open fact-checks (Dobbs $160 timing and seller, the ICE figure, the drafted Google and Meta claims, and "Meta makes that back in about nine days": $5B against about $201B 2025 revenue, devlog 109).
2. **Behavioural-data inferences, in depth:** what recorder `B` (scrolling, pauses, tab switching, highlighting, touches) can support beyond the current ending.
3. **Browser in the inference engine:** name it from the user-agent and Client Hints; Brave via `navigator.brave`; iPhone labels (CriOS, FxiOS, EdgiOS).
   - **With it: incognito / private browsing detection.** The user wants it called out whenever the signal is clear ("it would be powerful"); silent otherwise, no false accusations (compare the audio false positive, devlog 103). Chromium: low storage quota (already in `extended.storage.quota`); Safari and Firefox need small storage probes (e.g. the open-source detectIncognito approach, run in-page). Browser vendors keep closing these gaps: re-check per browser version.
4. **Decide the IP lookup on the public site:** every visitor's IP goes to country.is (meant for development; Pages can't run the planned server function). `PRODUCT.md` → "Hosting".
5. **Page weight:** about 9 MB of area data for US visitors; trim or load in stages before wide sharing.
6. **Recorder `B` gaps:** it counts the page's automatic scrolling as scrolling; section reading time needs half a section on screen, so long sections rarely count.
7. **Then:** proofread and fact-check the whole page (incl. the Gaza line's en dash beside an em dash); the final pass on opening and closing sentences (one closing "what this means" per paragraph); re-run the 30 test visitors (`tests/results.md` is as of devlog 069, before the engine changes in 103).
8. **Stashed in `PRODUCT.md`:** "how few share your setup" (E3). (The fingerprint bars it conflicted with were removed with the old page.)

## Project rules

- **Local recorders keep nothing beyond a single session.** Data recorded about a visitor (`simGA`, `B`, `X` and any future recorder) stays in page memory only: never written to cookies, localStorage, IndexedDB or a server. The page's own demonstration cookies are a separate question, flagged in `PRODUCT.md` to revisit.
- **Check outside services against the project's purpose.** Before proposing any third party that would receive visitor data, check whether it logs, sells or shares that data, or is a registered data broker, and flag any conflict with the project's purpose. Cost and convenience come second (devlog 015).
- **`README.md` is updated only at major milestones, when the user says so.** Don't update it as part of routine work (devlog 040).

## Files

- `PRODUCT.md`: loose directions for the project, with ideas clustered into areas of exploration as they come up in conversation.
- `claude-devlog.md`: raw record of every instruction exchange.

## Learnings

Distilled from `claude-devlog.md`. Add or revise an entry only when a pattern emerges (recurring misinterpretations, approaches that reliably match intent), not after every exchange. Tell the user when this section changes. Keep each entry short and phrased as guidance.

- **Scope to the narrowest reading.** Corrections so far have removed things I added: displaying data, and verification steps (003). Propose the core change only, and offer extras like display, QA or follow-on edits as separate optional suggestions, not part of the interpretation. The user works in deliberate stages (collect → reflect → interpret → test).
- **Keep `PRODUCT.md` entries brief.** The user asked for a condensed synopsis instead of a full overview (005). Record conclusions and decisions in a line or two; detailed reasoning stays in conversation or the devlog.
- **Group by feature in `PRODUCT.md`.** Keep a feature's findings, constraints, open questions and fix-later notes together in one item, not split across sections by type (007).
- **Capture deferred items in `PRODUCT.md`.** When an exchange leaves something unresolved or explicitly for later, the user asks for a note so it isn't lost (004, 006, 012). Include that note in the interpretation by default.
- **Don't soften statements.** The user removed four hedges and disclaimers in one review (045): "this page can't know your own", "none of this means… charging you more", Uber's denial, the broker-inaccuracy line. Don't add disclaimers or hedges that soften a statement's impact; state the documented fact and stop. (Saying when something is a likelihood still applies.)
- **Don't run or edit tests unless asked.** Twice the user held off test runs while reviewing results (011, 013). Mention when a run would help; don't include it in the interpretation by default.
