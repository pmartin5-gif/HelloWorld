# Research Plan

The plan for "Next up" step 3 (`CLAUDE.md`). Set up in devlog 019. **Complete (devlogs 020–028).** Passes A–D, source check, folded into `inference-map.md` and built into `index.html`.

**Round 2 (devlog 057): level 5–6 inferences.** Findings verified; awaiting the user's review. See §11.

---

## 1. Purpose

**Discovery first.** Find out what can be inferred about a person from the data this page collects, by searching for correlations others have documented. Some of those will become inferences we haven't thought of yet. Checking the rules we already have is a secondary track (§7).

**The bar for a finding** (from the user's guiding principles, `inference-map.md` → Standards):
- It's about *this person*, not their area or people in general
- It reveals something hidden: the "how did it know that?" moment
- The user's examples (income band and rent from hardware plus location; immigration timing from a phone's model and age; employer from the network; likely industry) show the *type* of inference wanted. They are not a checklist to verify

**Three perspectives worth reflecting back:**
- What research shows (correlations with evidence behind them)
- How advertisers, marketers and data brokers characterize people like the visitor, and how they'd target them
- How a bad actor could use the same data (scams, discrimination, stalking, persecution)

**Accuracy isn't required for industry inferences.** If advertisers, marketers or bad actors draw an inference, that is the finding, even when their data is unreliable. Sometimes the weak basis is itself the point: "advertisers label you X based on nothing more than Y."

## 2. Scope

- **US only** (sources, populations and datasets)
- **All data the page collects**, grouped as in the engine (§5)
- **New data points** the current setup could collect, where a source shows they'd unlock a meaningful inference. They must be local, or pass the third-party rule (`CLAUDE.md` → Project rules)
- **Sensitive topics are in scope for the search:** gender, sexuality, health, disability, religion, politics, immigration, finances, age (incl. minors). Each finding is marked ⚑ and decided case by case before anything is built

## 3. Where to look

Cast a wide net. Reliability can be traded off when the wording carries the source's perspective (§4).

- **Peer-reviewed research:** economics (e.g. device ownership and income), credit scoring from digital footprints, browser fingerprinting and security studies, human-computer interaction, sociology and demography
- **Polling and surveys:** e.g. Pew Research Center (device and internet use by income, age, race, politics), Gallup, industry surveys
- **Government and regulator reports:** FTC (data brokers, surveillance pricing), CFPB, state attorneys general, congressional hearings
- **Marketers and advertisers, in their own words:** audience-segment catalogs from data brokers and ad platforms, ad-industry audience taxonomies, ad-tech documentation and patents, marketing case studies, trade press, conference talks
- **Journalism and investigations:** reporting on how specific companies profile and target people
- **Public datasets** for area data that feeds person-level conclusions: Census ACS by ZIP, County Business Patterns, BLS wages, USDA rural–urban codes

## 4. Evidence types and wording

Every finding records its evidence type, which sets the wording:

| Evidence type | Example source | Supports wording like |
|---|---|---|
| **Research** | Peer-reviewed study, large survey | "You most likely…" / "People with [X] are [N] times more likely to…" |
| **Industry claim** | Data-broker segment, ad-tech patent, marketing case study | "Advertisers characterize people like you as…" / "According to marketers…" |
| **Bad-actor use** | Documented case, regulator report, investigation | "This is the kind of detail used to…" |

The page labels industry and bad-actor statements as *their* view, not a fact about the visitor. Where the industry's basis is weak, say so: "Advertisers place you in [segment] based on nothing more than [signal]."

**Targeting statements go in the profile** when they are **truthful, considered and impactful** (user, devlog 019):
- Fails: "Advertisers know the sun is out where you are." (common knowledge, says nothing about the person)
- Passes: "Because you work in government, you're [three times] more likely to receive targeted ads from lobbying campaigns." (the type of statement wanted; the figure is illustrative, not a claim to verify)

## 5. How to search: three passes

Researching one data group at a time would miss inferences that come from combining groups, and those are usually the strongest. So the research runs in three passes.

### Pass A · Start from the person (main pass)
Begin with what advertisers, data brokers and researchers want to know about someone, and search for *any* signal that predicts each attribute, whatever its group:
- **Money and work:** income, wealth, financial distress, occupation, industry, employer, work schedule
- **Life stage:** age (incl. minors), education, student status, household and family, parent, homeowner or renter
- **Identity ⚑:** ethnicity, immigration and origin, language, religion, politics, gender, sexuality
- **Health ⚑:** health conditions, disability, pregnancy
- **Life events:** moving, a new job, a new relationship or baby, travel, job loss
- **Interests and behavior:** hobbies, purchase intent, media habits, susceptibility to persuasion

Data-broker audience catalogs and the ad industry's audience taxonomy are organized this way, which makes them a natural guide.

### Pass B · Start from the signals (sweep)
Go through the data group by group (list below) to catch correlations Pass A wouldn't think to look for.

### Pass C · Combine
Build a grid of attributes (Pass A) × signals (by group). Any attribute predicted by two or more **independent** groups is a candidate Tier 2 conclusion, e.g. premium hardware (D) + low-income area (I) + a dominant local industry (area data) → likely industry.

### Data groups
Order for Pass B: richest groups first. Full inventory in `data-audit.md` §1–3; the rules that use each group are in `inference-map.md`.

1. **I · Internet connection:** city/ZIP, provider and network type (home, mobile, satellite, campus, school, hospital, library, public Wi-Fi, military, prison, employer), VPN/relay use
2. **D · Device hardware:** phone model and age, iPhone vs. Android, GPU, Apple chip tier, memory, CPU speed, screen and display quality, multiple monitors, battery, data saver, out-of-date software
3. **T · Time and behavior:** time and day of visit, late-night use, attention (tab switching, reading time, scrolling, copying), automation
4. **L / Z · Locale and time zone:** languages and their order, language region, date/number formats, time zone and mismatches
5. **W · Installed software:** fonts (professional, regional, accessibility), text-to-speech voices, keyboard layout
6. **P · Privacy tools:** ad blockers, fingerprint protection, Tor, VPNs, Do Not Track / GPC
7. **A · Accessibility:** contrast, motion, colours, reading-support fonts
8. **H · History:** return visits, referrer, tab history length

For each group: what has been correlated with these signals, alone or combined with other groups.

**New data to watch for:** candidates already noted in `data-audit.md` §3 (typing rhythm, touch and grip, device motion) and §5 (permission-gated), plus anything a source shows is predictive and collectable locally.

## 6. Findings log

Findings go in §9 of this file, one entry each:

- **Data points:** which signals
- **Groups combined:** which evidence groups (one, or several for Tier 2)
- **Inference:** what it says about the person
- **Source:** citation and link
- **Evidence type:** research / industry claim / bad-actor use
- **Reliability of the industry's inference** (industry and bad-actor findings): shown to be accurate / unproven / known to be wrong
- **Strength:** sample, effect size or how widely the claim is made
- **Wording frame:** "you most likely…" / "advertisers characterize you as…" / "used to…"
- **"How did it know" rating:** high / medium / low
- **Sensitivity:** ⚑ category, if any
- **Needs:** data we have / new data to collect / dataset to bundle
- **Candidate rule:** a new Tier 1 or Tier 2 rule, or a change to an existing one

## 7. Secondary track: checking existing rules

From `inference-map.md`:
- **`?` sources:** T1-01 (release-year table), T1-03 (GPU tiers), T1-05 (premium displays), T1-06 (browser versions), T1-07 (CPU baseline), T1-08 (data saver), T1-13, T1-14, T1-17 (Adobe fonts), T1-18, T1-32/33 (provider table), T2-A (combination), T2-B, T2-D (model codes), T2-E
- **✓ sources to check:** Bertrand & Kamenica (2018) for T1-02/T2-A; Census ACS for T1-12/T2-C; Microsoft lifecycle for T1-06; Adobe pricing for T1-17; WebDriver, Tor and browser docs for T1-19, T1-21, T1-22
- **`[STAT]` placeholders:** T1-02 (iPhone/income accuracy), T1-03 (system price), T1-04 (chip price), T1-07 (price band), T1-12 → T2-C (language figures), T1-17 (Adobe price), T2-A (income band), T2-B (prepaid/limited-plan users by income), T2-C (share identifying as Hispanic or Latino)
- **Open questions:** phone replacement cycle (user's figure: 2–4 years); IP location accuracy in the US; smartphone-only internet use by income; T1-14 and T2-E at risk of being cut

## 8. Datasets to bundle

All public; bundled in the page so no visitor data leaves it. From `inference-map.md` Part 5:
- Census ACS by ZIP: income, rent, home ownership, language, industry
- County Business Patterns / BLS: industry wages by area
- Phone model → release year
- Provider table (ISPs, campuses, hospitals, public Wi-Fi, VPN and hosting networks)
- USDA rural–urban codes by ZIP

## 9. Findings

### Pass A · Start from the person (devlog 020)

**How to read these.** Figures come from search summaries of the sources, not full-text reads. Check each figure against the primary source before building (listed at the end of this pass). Each entry gives the §6 fields in a compact form. Abbreviations: **Groups** = evidence groups (§5). **How** = "how did it know" rating. **Rel.** = reliability of an industry or bad-actor inference.

**Strongest candidates** (high "how did it know", supportable with data we have): A-02, A-03, A-06, A-08, A-09, A-10, A-11, A-24, A-35, A-40, plus guard A-15 (fixes an existing rule).

**No supportable signal found** for politics, religion, sexuality, gender, parenthood, job loss, or older age from settings. Politics, religion and sexuality are recorded as bad-actor context only (A-27 to A-29).

#### Money and work

**A-01 · iPhone predicts top-quarter income**
- Data: iPhone/iPad (T1-02) · Groups: D · Inference: you're more likely in the top income quarter
- Source: Bertrand & Kamenica, "Coming Apart? Cultural Distances in the US over Time," *AEJ: Applied* 2023 ([NBER w24771](https://nber.org/papers/w24771)); [Chicago Booth Review](https://www.chicagobooth.edu/review/no-america-not-more-divided-ever)
- Research · Strength: in 2016, owning an iPhone was 69% predictive of high income (iPad 67%), and no brand in any year was more predictive. "Predictive" = how often the item correctly identifies a high-income person, not the share of owners who are high-income. ✓ (source check)
- Frame: "you most likely…" · How: medium · ⚑ finances · Needs: have
- Candidate: confirms T1-02 and the device part of T2-A; source for T1-02's `[STAT]`. Breaks for teens (A-15)

**A-02 · Your phone's operating system predicts whether you repay loans**
- Data: iOS vs. Android (T1-02) · Groups: D · Inference: lenders' models score you as a better or worse credit risk
- Source: Berg, Burg, Gombović & Puri, "On the Rise of FinTechs: Credit Scoring Using Digital Footprints," *Review of Financial Studies* 2020 ([FDIC working paper](https://www.fdic.gov/analysis/cfr/working-papers/2018/cfr-wp2018-04.pdf); [VoxEU summary](https://voxeu.org/article/digital-footprints-and-credit-scoring))
- Research · Strength (✓ read in full): 270,399 furniture purchases, Oct 2015–Dec 2016; average default 0.94%. Android 1.79% vs. iOS 1.07% vs. Mac 0.69%. The iOS–Android gap equals the gap between a median credit score and the 80th percentile. Also: orders placed midnight–6 AM default at 1.97% (about twice average; noon–6 PM buyers are half as likely to default); customers arriving via paid ads default most (1.11%), those typing the URL less (0.84%); a mistyped email address 5.09%; Do Not Track users 0.88% (about average). **German retailer: outside the US-only scope**, included as the founding study for digital-footprint credit scoring
- Frame: "Research used by lenders finds…" · How: high · ⚑ finances · Needs: have
- Candidate: new targeting statement on T1-02: "Lending research finds iPhone users repay loans more reliably than Android users. The gap is about as large as the one between an average credit score and a top-fifth one." Also new: late-night visits (T1-16) and arrival via an ad (T1-29) were both lending risk signals in the same study. Needs a US source before building

**A-03 · Mac users are shown pricier hotels**
- Data: macOS (user agent) · Groups: D · Inference: travel sites treat you as a bigger spender
- Source: Wall Street Journal (Mattioli, 2012), via [NPR](https://www.npr.org/sections/thetwo-way/2012/06/26/155756095/orbitz-shows-mac-users-pricier-hotel-options-big-deal-or-no-brainer) and [ABC News](https://abcnews.com/Travel/mac-users-higher-hotel-prices-orbitz/story?id=16650014)
- Industry claim · Rel.: shown accurate (Orbitz's own data) · Strength: Mac users spent as much as 30% more on hotels and were 40% more likely to book 4–5 star hotels (company figures, via ABC News). Orbitz ranked pricier options first; prices for the same room didn't change
- Frame: "companies…" · How: high · Needs: have
- Candidate: new Tier 1 targeting statement for Mac visitors

**A-04 · Your location sets the price you're shown**
- Data: ZIP from IP (T1-31) · Groups: I (+ ACS income by ZIP) · Inference: you may be paying more because of where you live
- Source: Wall Street Journal 2012 (Staples), via [Consumerist](https://consumerist.com/2012/12/28/staples-com-others-charge-you-different-prices-based-on-where-you-live) and [WTOP](https://wtop.com/news/2012/12/stores-change-online-prices-based-on-shoppers-locations); [Penn study](https://core.ac.uk/download/219378595.pdf)
- Industry practice (journalism, tested from 42,000 ZIPs) · Rel.: shown · Strength: distance to a rival store explained about 90% of the pattern. ZIPs that got discounts averaged $59,900 household income vs. $48,700 for those that didn't, so lower-income areas paid more as a side effect
- Frame: "online stores have…" · How: high · ⚑ finances · Needs: ACS income by ZIP (bundle)
- Candidate: targeting statement attached to T1-31 when the ZIP's income is below the median. About how *you* are priced, so it passes the area-data rule only inside a statement about the person

**A-05 · ZIP pricing ends up as pricing by race**
- Data: ZIP (T1-31) · Groups: I · Inference: geographic pricing charges some groups more
- Source: [ProPublica 2015](https://www.propublica.org/article/asians-nearly-twice-as-likely-to-get-higher-price-from-princeton-review); [Technology Science](https://techscience.org/a/2015090103/)
- Bad-actor / industry use · Rel.: shown · Strength: customers in areas with a high density of Asian residents were 1.8× as likely to be offered higher prices, regardless of income (measured by area, not per customer); one course ranged from $6,600 to $8,400
- Frame: "used to…" · How: medium · ⚑ ethnicity · Needs: ACS by ZIP
- Candidate: supporting example for A-04. Not a person-level statement on its own

**A-06 · Mouse movements and location feed individual pricing**
- Data: live behavior (T1-27), location (T1-31) · Groups: T, I · Inference: what you do on a page can change the price you see
- Source: [FTC surveillance pricing study, initial findings, Jan 2025](https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-surveillance-pricing-study-indicates-wide-range-personal-data-used-set-individualized-consumer)
- Regulator report · Rel.: documented capability; the FTC's examples are hypothetical, and it made no finding of illegality · Strength: pricing intermediaries say they use location, demographics, browsing history, abandoned carts and mouse movements
- Frame: "pricing firms studied by the FTC…" · How: high · Needs: have
- Candidate: a sentence in T1-27 live behavior: "Pricing firms studied by the FTC use this kind of mouse-movement data to tailor prices."

**A-07 · Smartphone-only internet goes with low income**
- Data: mobile carrier (T1-31/32), phone · Groups: I, D · Inference: you may not have home internet, which goes with low income
- Source: [Pew Research Center, 2025 survey](https://www.pewresearch.org/chart/young-adults-hispanic-adults-those-with-lower-incomes-are-more-likely-to-rely-on-smartphones-for-internet/); [mobile fact sheet](https://www.pewresearch.org/internet/fact-sheet/mobile/)
- Research · Strength (✓, updated): 2026 survey: 29% of adults earning under $30K are smartphone-only, vs. 18% at $30–70K, 12% at $70–100K and 7% at $100K+ (2025: 34/19/10/4). Overall 16%; higher among young and Hispanic adults
- Frame: "you most likely…" (with care) · How: medium · ⚑ finances · Needs: have
- Candidate: source and `[STAT]` for T2-B's planned mobile path. Caveat: being on cellular at home hours doesn't prove there's no home broadband

**A-08 · Data brokers sell lists of financially struggling households**
- Data: whatever fires T2-B · Groups: D (+ I) · Inference: you fit the profile brokers sell to lenders
- Source: [US Senate Commerce Committee, Dec 2013](https://www.commerce.senate.gov/services/files/0d2b3642-6221-4888-a631-08f2f255b577); [FTC, May 2014](https://www.ftc.gov/system/files/documents/reports/data-brokers-call-transparency-accountability-report-federal-trade-commission-may-2014/140527databrokerreport.pdf)
- Industry claim · Rel.: the segments exist; how they're assigned is undisclosed · Strength (✓ both reports read): Senate: "Rural and Barely Making It," "Ethnic Second-City Strugglers," "Retiring on Empty: Singles," "Tough Start: Young Single Parents," "Credit Crunched: City Families," and Experian's "Hard Times" ("the poorest lifestyle segment in the nation"). FTC: "Urban Scramble" and "Mobile Mixers" (high concentration of Latinos and African Americans with low incomes), "Rural Everlasting," "Thrifty Elders," "Financially Challenged"
- Frame: "data brokers have sold lists of people like you as…" · How: high · ⚑ finances · Needs: have
- Candidate: targeting sentence in T2-B using confirmed names only

**A-09 · Naming your employer from your IP address is a product**
- Data: organization from IP (T1-32 "anything else") · Groups: I · Inference: the site knows where you work
- Source: vendor material: [Clearbit](https://clearbit.com/blog/ip-intelligence-for-remote-work), [Demandbase](https://www.demandbase.com/blog/why-company-identification-is-trickier-than-you-think/), [Leadfeeder](https://leadfeeder.com/blog/website-visitor-identification/how-to-identify-anonymous-website-visitors), [Abmatic](https://abmatic.ai/blog/reverse-ip-lookup-guide-2026)
- Industry claim · Rel.: varies. Vendors claim a confident company match for roughly 10–40% (Leadfeeder) to 35–50% (Abmatic) of business-site sessions. Demandbase calls registry data inaccurate
- Frame: "sales software does this…" · How: high · Needs: have
- Candidate: sentence in T2-G: "Sales software sold to websites does exactly this: it names the company behind a visit so a sales team can follow up."

**A-10 · Government networks are an ad audience for lobbyists** (the user's example)
- Data: government organization from IP (new provider type) · Groups: I · Inference: you're on a government network and the audience lobbying campaigns pay to reach
- Source: [Rational 360](https://rational360.com/?p=531) (IP-matched campaigns aimed at state legislators and staff); [FiscalNote](https://fiscalnote.com/products/audience-extension-advertising) (congressional-staff segments with IP targeting); Last Week Tonight 2022, which reached at least three IPs inside the Capitol ([National Law Review](https://natlawreview.com/article/last-week-tonight-host-pokes-congress-over-data-brokering-regulation)); critique in [ClickZ](https://clickz.com/?p=48267)
- Industry claim · Rel.: shown to work. No figure found for "N times more likely"
- Frame: "advocacy firms sell…" · How: high · Needs: add a `government` type to the provider table (federal, state, `.gov` organizations)
- Candidate: new T1-32 network type plus targeting statement: "Lobbying and advocacy firms sell ad campaigns aimed at the IP addresses of government buildings. On this network, you're who they're paying to reach."

**A-11 · Military networks: data sold cheaply, members targeted by predatory lenders**
- Data: military network (T1-32) · Groups: I · Inference: you're likely a servicemember, and so a target
- Source: [Duke, Sherman et al. 2023](https://techpolicy.sanford.duke.edu/wp-content/uploads/sites/4/2023/11/Sherman-et-al-2023-Data-Brokers-and-the-Sale-of-Data-on-US-Military-Personnel.pdf); [CFPB](https://www.consumerfinance.gov/about-us/blog/seeing-servicemembers-as-dollar-signs-in-uniform); [PIRG / CFPB complaints](https://pirg.org/resources/protecting-those-who-serve/)
- Bad-actor use + research · Rel.: shown · Strength: brokers sold servicemember records for $0.12–0.32 each; data on offer included names, home addresses, geolocation, net worth and religion (✓ MIT Technology Review). The DoD 2006 finding and lenders clustering near bases are unverified (the CFPB page supports only for-profit colleges targeting servicemembers)
- Frame: "used to…" · How: medium–high · ⚑ finances · Needs: have
- Candidate: targeting sentence on T1-32's military branch

**A-12 · Night-shift occupations**
- Data: time of visit (T1-16) + network type · Groups: T (+ I) · Inference: you may work nights
- Source: [NIOSH analysis of ATUS 2011–2020](https://stacks.cdc.gov/view/cdc/208173); [BLS ATUS](https://www.bls.gov/tus/tables/a4-1519.htm)
- Research (base rates only) · Strength: 41.7% of protective-service workers and 28.6% of food-service workers often work non-day shifts; about 3% of full-time workers are at work at 2 AM. **No study links browsing times to occupation**
- Frame: "you may…" · How: high only when combined · Needs: have
- Candidate: Pass C. A hospital network at night means a patient, a visitor or night staff (with A-35). Not a statement from time alone

**A-13 · Weekday daytime at home has too many readings**
- Data: residential ISP + computer + weekday 9–5 · Groups: I, T · Inference: none reliable
- Source: [WFH Research (SWAA) 2025](https://siepr.stanford.edu/publications/essay/working-home-2025-five-key-facts)
- Research · Strength: about a quarter of US paid workdays are work-from-home (7 points higher for parents of children under 8). Remote worker, unemployed, retired, student and shift worker all fit
- How: low · Candidate: **none**. Recorded so it isn't proposed later

**A-14 · Hiring algorithms rated people by their browser**
- Data: browser · Groups: D · Inference: an employer's software scored you as a better or worse hire
- Source: Evolv/Cornerstone, via [Smithsonian](https://www.smithsonianmag.com/smart-news/could-your-browser-make-you-better-employee-180954640/) and [Nextgov](https://www.nextgov.com/modernization/2015/03/if-you-use-firefox-or-chrome-youre-better-employee/107598/)
- Industry claim · Rel.: unproven (no causal finding, by the company's own account) · Strength: about 50,000 people hired after an online assessment; those who used a non-default browser such as Chrome or Firefox stayed about 15% longer and performed better. **Dated** (Internet Explorer era); the distinction means little now
- Frame: "based on nothing more than…" · How: medium · Needs: have
- Candidate: an example of a weak-basis inference, possibly for an explanatory section rather than a per-visitor statement

#### Life stage

**A-15 · Most US teens use iPhones, so iPhone ≠ income for young visitors**
- Data: iPhone (T1-02) · Groups: D · Inference: guard against a false income reading
- Source: Piper Sandler "Taking Stock With Teens," spring 2025 ([MacRumors](https://www.macrumors.com/2025/04/09/teen-iphone-ownership-continues-to-soar/)); [Pew, Oct 2025](https://www.pewresearch.org/internet/2025/10/08/how-parents-manage-screen-time-for-ki)
- Industry survey (n = 6,455) + research · Strength: 88% of US teens own an iPhone. Among kids 12 and under, lower-income parents are *more* likely to say their child has a smartphone (31% vs. 16% for upper-income)
- How: n/a (guard) · ⚑ minors · Needs: have
- Candidate: **fix to T2-A**. Don't read income from an iPhone on a school network or during school hours

**A-16 · Declined (devlog 021).** Detecting children from touch input. The page doesn't collect or reflect anything that singles out under-18s (`PRODUCT.md` → Minors). Don't propose again.

**A-17 · Age and gender from mouse movement and typing**
- Data: mouse dynamics (B), typing (new data) · Groups: T · Inference: age, gender
- Source: [Univ. of Delaware](https://www.eecis.udel.edu/~hnw/paper/gender16.pdf) (gender 89% in lab); [WWW 2016 companion](https://archives.iw3c2.org/www2016/WWW2016-Proceedings/companion/p61.pdf) (free web browsing: 60–67% precision); keystroke studies (age group 66–88%)
- Research · Strength: strong in lab, weak on real web pages
- How: low as built · Candidate: **none**. Doesn't change the Standards decision to leave gender out

**A-18 · Platforms already estimate age from behavior**
- Source: [Google, July 2025](https://blog.google/technology/safety-security/age-assurance-measures-safer-online-kids-teens-us/); [TechCrunch](https://techcrunch.com/2025/07/31/google-is-experimenting-with-machine-learning-powered-age-estimation-tech-in-the-u-s)
- Industry practice · Google estimates US users' age from search topics, video categories and account age; users it flags lose personalized ads
- Candidate: context only. Not our data

**A-19 · Older adults: no settings signal found**
- Source: [Pew mobile fact sheet](https://www.pewresearch.org/internet/fact-sheet/mobile/), [Pew short read, Jan 2026](https://www.pewresearch.org/short-reads/2026/01/08/internet-use-smartphone-ownership-digital-divides-in-u-s/)
- 79% of adults 65+ own a smartphone; 70% have home broadband. **No source links larger text, zoom or contrast to age**
- Candidate: none (gap)

**A-20 · Life-stage segments brokers sell**
- Source: Experian ([Mosaic](https://www.experian.com/marketing-knowledge-base/data/experian-mosaic), [syndicated audiences](https://www.experian.com/blogs/marketing-forward/reach-every-financial-consumer-with-experian-audiences/page/12))
- Industry · "New Parents: Child Aged 0–36 Months," "New Movers: High Spenders," Mosaic's 71 household types (e.g., "Promising Families")
- Candidate: none alone. No signal on this page detects parenthood

#### Identity ⚑

**A-22 · Spanish at home → about 92% Hispanic or Latino**
- Data: language (T1-11) + W · Groups: L, W · Inference: likely Hispanic or Latino
- Source: [Pew analysis of 2011 ACS](https://www.pewresearch.org/short-reads/2013/08/13/spanish-is-the-most-spoken-non-english-language-in-u-s-homes-even-among-non-hispanics/); [Census 2018–22](https://census.gov/newsroom/press-releases/2023/language-at-home-acs-5-year.html)
- Research · Strength: 34.8M Hispanic vs. 2.8M non-Hispanic Spanish speakers ≈ 92–93% (my arithmetic, 2011 data)
- Frame: "you most likely…" · How: medium · ⚑ ethnicity · Needs: a current ACS cross-tab
- Candidate: `[STAT]` for T2-C

**A-23 · Scammers single out Spanish-speaking communities**
- Data: language (T2-C) · Groups: L, W · Inference: you're the kind of target certain scams aim at
- Source: [FTC, Latino communities](https://www.militaryconsumer.gov/scam-alerts/protecting-every-community-update-ftcs-work-combat-fraud-targeting-latinos); [FTC Serving Communities of Color, 2021](https://www.ftc.gov/system/files/documents/reports/serving-communities-color-staff-report-federal-trade-commissions-efforts-address-fraud-consumer/ftc-communities-color-report_oct_2021-508-v2.pdf)
- Bad-actor use · Strength: impersonation scams are the top report from majority-Latino areas, with more job and business-opportunity scams than elsewhere and more payment by cash or crypto. Under-reported
- Frame: "used to…" · How: medium · ⚑ · Needs: have
- Candidate: targeting sentence in T2-C

**A-24 · Platforms have labeled ethnicity from behavior and let advertisers exclude by it**
- Data: language and other signals (T2-C) · Groups: L, W · Inference: ad systems guess your ethnicity, on a weak basis
- Source: [ProPublica 2016](https://www.propublica.org/article/facebook-lets-advertisers-exclude-users-by-race); [TechCrunch](https://techcrunch.com/2016/10/28/facebook-ethnic-affinity/)
- Industry practice · Rel.: unproven. Facebook assigned "Ethnic Affinity" from pages people liked or engaged with; ProPublica's ad excluding Black, Asian and Hispanic affinities from a housing category was approved in 15 minutes
- Frame: "based on nothing more than…" · How: high · ⚑ · Needs: have
- Candidate: targeting sentence in T2-C

**A-25 · Immigration enforcement buys advertising and location data**
- Data: international model (T2-D), language, location · Groups: D, L, I · Inference: details like these are what that data contains
- Source: [ACLU FOIA](https://www.aclu.org/cases/aclu-v-department-homeland-security-commercial-location-data-foia); [Axios, Oct 2025](https://www.axios.com/2025/10/21/ice-surveillance-trump-deportations); [The Register, Jan 2026](https://www.theregister.com/2026/01/27/ice_data_advertising_tech_firms/)
- Bad-actor / government use · Rel.: shown (purchases documented). CBP/ICE bought from Venntel and Babel Street; ICE bought PenLink's tool in 2025 and in Jan 2026 asked for ad-tech data. **No source says they filter by phone model**
- Frame: "this is the kind of data…" · How: high · ⚑⚑ immigration · Needs: have
- Candidate: sentence in T2-D, if the user decides it's appropriate. Wording must stay at "this kind of data"

**A-26 · Phone replacement cycle about 2.5 years** (secondary track, T2-D timeframe)
- Source: Statista forecast via [BankMyCell](https://www.bankmycell.com/blog/average-lifespan-of-smartphone); [YouGov, Nov 2025](https://yougov.com/en-us/articles/53648-americans-plan-faster-smartphone-upgrades-and-fewer-expect-to-buy-budget-models)
- Industry forecast · 2.49 years for US consumers (2025). Buyers intending to keep phones 1–2 years rose from 15% to 25% since 2023
- Candidate: loosely supports the user's 2–4 year figure. A CIRP or Counterpoint US figure would be better

**A-27 · Politics: no reliable device signal**
- Hunch 2011 (iPhone leans liberal, mostly-iPhone sample), DeviceAtlas (state-level only), Velti/Harris 2012 (roughly even: 47% vs. 50%) ([PhoneArena](https://www.phonearena.com/news/iOS-vs-Android-by-State-Republicans-vs-Democrats-iPhone_id110857), [NBC](https://www.nbcnews.com/news/world/smartphone-users-prefer-obama-survey-says-flna876214))
- Weak, dated, contradictory · Candidate: **none** (fails "truthful")

**A-28 · Religion: bad-actor context only**
- The US military bought location data from the Muslim Pro prayer app through X-Mode ([Vice 2020](https://www.vice.com/en/article/muslim-pro-location-data-military-xmode)); brokers sell servicemembers' religion (A-11)
- No signal on this page supports a religion inference (a language is not a religion) · Candidate: none

**A-29 · Sexuality: bad-actor context only**
- "Commercially available app signal data" used to out a priest via Grindr ([Gizmodo](https://gizmodo.com/a-priest-was-outed-by-his-phones-location-data-anyone-1847334277)) · No signal here supports it; Standards keep it out · Candidate: none

#### Health ⚑

**A-30 · High contrast: a base rate for T2-E**
- Data: forced colors, contrast (T1-24) · Groups: A · Inference: low vision (weak)
- Source: Microsoft figure via [W3C CSSWG 2019](https://lists.w3.org/Archives/Public/www-archive/2019Feb/att-0002/CSSWG_F2F_High_Contrast.pdf) and [Smashing](https://smashingmagazine.com/2022/06/guide-windows-high-contrast-mode/); [WebAIM low-vision survey 2018](https://webaim.org/projects/lowvisionsurvey2) (n = 248)
- Research · Strength: High Contrast Mode is on about 4% of active Windows machines; 51% of low-vision respondents use some high-contrast mode. W3C is still debating the privacy of these queries ([2025 issue](https://lists.w3.org/Archives/Public/public-css-archive/2025Jun/0163.html))
- How: medium · ⚑ disability · Candidate: keeps T2-E alive with weak wording ("about half of people with low vision use this setting"). No data for reduced motion

**A-31 · Dyslexia fonts: no usage data** — prevalence 3–7% (strict) to 5–15% ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC8183124)); nothing on who installs OpenDyslexic. T1-25 stays unsourced

**A-32 · Tremor visible in mouse movements**
- Data: mouse path (B) · Groups: T · Inference: a motor condition (not to be built)
- Source (✎ citation corrected): White, Doraiswamy & Horvitz, "Detecting neurodegenerative disorders from web search signals," *npj Digital Medicine* 2018 ([PMC6550228](https://pmc.ncbi.nlm.nih.gov/articles/PMC6550228); [Duke Scholars](https://scholars.duke.edu/publication/1468380)); White & Horvitz, "Population-scale hand tremor analysis via anonymized mouse cursor signals," *npj Digital Medicine* 2019 ([PMC6760188](https://pmc.ncbi.nlm.nih.gov/articles/PMC6760188))
- Research · Strength: 31,321,773 Bing users; features included cursor-position oscillation; Parkinson's sensitivity 94.2% at a 20% false-positive rate. The 2019 paper's cursor tremor estimates aligned with self-reports and clinical findings. Low sampling resolution limits it
- Frame: capability, not a diagnosis · How: high · ⚑ health
- Candidate: possibly a general sentence alongside T1-27 ("Researchers have screened for Parkinson's from mouse movements like the ones this page recorded"). Never a per-visitor health claim

**A-33 · Late-night use and mental health**
- Source: adolescent study, midnight–5 AM use linked to shorter sleep and more internalizing symptoms ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/pmid/29280394)), self-reported
- Research, weak for an individual · ⚑ · Candidate: **none** (too strong for T1-16)

**A-34 · Brokers sell mental-health lists**
- Source: [Duke, Kim 2023](https://techpolicy.sanford.duke.edu/data-brokers-and-the-sale-of-americans-mental-health-data/)
- Industry · 11 of 37 brokers would sell data on depression, anxiety, bipolar disorder, PTSD and more; some lists included names and addresses ("Anxiety Sufferers")
- Candidate: context only. Not linked to any signal here

**A-35 · Hospital networks and leaked health data**
- Data: hospital network (T1-32) · Groups: I (+ T) · Inference: you're at a hospital; hospital sites have leaked visitors' details to ad platforms
- Source: [The Markup, "Pixel Hunt," 2022](https://themarkup.org/pixel-hunt/2022/06/16/facebook-is-receiving-sensitive-medical-information-from-hospital-websites)
- Bad-actor / industry use · Rel.: shown · Strength: the Meta Pixel was on 33 of the top 100 US hospital sites, sending appointment clicks, doctor names and conditions; also inside 7 patient portals
- Frame: "used to…" · How: medium–high · ⚑ health · Needs: have
- Candidate: sentence on T1-32's hospital branch. Pass C: hospital network at night (A-12)

**Pregnancy (context):** Target scored shoppers for pregnancy from about 25 products and estimated due dates (Duhigg, *NYT Magazine* 2012, via [HealthWorks Collective](https://www.healthworkscollective.com/target-knows-you-re-pregnant-even-if-no-one-else-knows)). No signal here.

#### Life events

**A-36 · New movers are the life event marketers most want**
- Data: possibly a clock vs. connection mismatch (T1-34) · Groups: Z, I · Inference: a recent move (weak)
- Source: vendors: [Porch Group Media](https://porchgroupmedia.com/blog/top-items-new-movers-purchase-in-the-first-12-months/), [speedeon](https://speedeondata.com/?p=35063); Experian (13M movers a year)
- Industry claim · Rel.: figures inconsistent (Porch Group's page now says about $11,000 during a move; the $8,068 figure wasn't found); most buying decisions fall within 2 months of a move
- How: medium · Candidate: weak. A possible extra reading for T1-34, not a statement on its own

**A-37 · Prices change by where you're connecting from and on what**
- Data: location (T1-31, T2-I), phone vs. computer · Groups: I, D
- Source: [Hannak et al., IMC 2014](https://khoury.northeastern.edu/home/ancsaaa/files/imc151.pdf); [2017 follow-up (arXiv 1712.03031)](https://arxiv.org/pdf/1712.03031.pdf)
- Research · Strength (✓ papers read): personalization on 9 of 16 sites; Cheaptickets and Orbitz gave logged-in "members" cheaper hotels; Home Depot and Travelocity personalized results for mobile browsers (the $230 vs. $120 figure is from press coverage, not the paper). Hupperich et al. 2017, "An Empirical Study on Price Differentiation Based on System Fingerprints," found location-based price differences
- Frame: "sites have been found to…" · How: medium · Needs: have
- Candidate: sentence in T2-I (traveling) and with T1-01 (phone)

**Job loss, new job:** no source links any signal here. Gap.

#### Interests and behavior

**A-39 · Advertisers' picture of ad-blocker users**
- Data: ad blocker (T1-20) · Groups: P
- Source: GWI via [Backlinko](https://backlinko.com/ad-blockers-users) and [Press Gazette](https://pressgazette.co.uk/marketing/ad-blockers-mean-publishers-missing-out-on-ad-revenue-from-one-in-five-readers/); [Ghostery/Censuswide 2024](https://ghostery.com/blog/privacy-report-advertisers-and-adblockers)
- Industry claim · Rel.: unproven for an individual · Strength: 23% (GWI Q2 2024) to 32.5% (GWI Q2 2025) of US users, 52% (Ghostery). The "men 25–34" and "young men with a high level of education" descriptions are global, not US
- Frame: "advertisers characterize…" · How: low–medium · Candidate: optional sentence on T1-20

**A-40 · A dying battery means you'll pay more**
- Data: battery level and charging (D, Chromium only) · Groups: D · Inference: you're more willing to pay right now
- Source: Uber's head of economic research, Keith Chen, on NPR *Hidden Brain*, 2016 ([TechRadar](https://techradar.com/news/car-tech/you-re-more-likely-to-pay-uber-s-surge-prices-on-a-low-battery-1321900), [Quartz](https://qz.com/689060/uber-has-pinpointed-the-moment-youre-most-likely-to-pay-for-surge-pricing))
- Industry claim · Rel.: shown in Uber's own data; Uber says it doesn't use it to set fares · Strength: "one of the strongest predictors" of accepting surge pricing
- Frame: "Uber found…" · How: high · Needs: have
- Candidate: new Tier 1 when battery is low and not charging: "Uber found people with a dying battery are more willing to pay surge prices. Yours is at [12%]."

**A-41 · Late-night shopping is more impulsive (industry surveys)**
- Data: late night (T1-16) · Groups: T
- Source: [CouponFollow 2026](https://couponfollow.com/research/late-night-shopping-costs) (n = 1,010: 39% buy on impulse late at night, 47% overspent); PayPal (Australia)
- Industry survey · Rel.: unproven; no peer-reviewed confirmation
- How: low–medium · Candidate: optional targeting sentence on T1-16

**A-42 · Personality-matched ads**
- Source: Matz et al., *PNAS* 2017 ([PubMed](https://pubmed.ncbi.nlm.nih.gov/29133409/)); critiques ([PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6112709))
- Research, contested · Up to 1.5× purchases when ads matched personality inferred from Facebook Likes
- Candidate: none. No personality signal here

#### To check in primary sources before building

- Berg et al. (A-02): whether time of purchase or Do Not Track also predicted default; a US equivalent
- Bertrand & Kamenica (A-01): which device the 69% belongs to and the exact definition
- FTC 2014 Appendix B (A-08): confirm segment names
- Current ACS cross-tab of Spanish speakers by Hispanic origin (A-22)
- Original WSJ articles (A-03, A-04) and Hannak 2017 (A-37)
- CIRP or Counterpoint US replacement cycle (A-26)

### Pass B · Start from the signals (devlog 022)

Same format and caveats as Pass A (figures come from search summaries). Signals already covered in Pass A are cross-referenced, not repeated.

**Strongest new candidates:** B-01, B-03, B-14, B-18, B-20, B-23. **Guards on existing rules:** B-04, B-08. **Secondary track (sources for existing rules):** B-02, B-06, B-10, B-11, B-26.

#### I · Internet connection

**B-01 · Same price, slower internet in lower-income neighborhoods**
- Data: provider (T1-32) + ZIP (T1-31) · Groups: I (+ ACS income by ZIP) · Inference: your provider likely offers you a worse deal than richer neighborhoods get
- Source: [The Markup, "Dollars to Megabits," 2022](https://themarkup.org/still-loading/2022/10/19/dollars-to-megabits-you-may-be-paying-400-times-as-much-%20as-your-neighbor-for-internet-service); [methodology](https://themarkup.org/show-your-work/2022/10/19/how-we-uncovered-disparities-in-internet-deals)
- Industry practice (journalism) · Rel.: shown; AT&T called it "fundamentally flawed" · Strength: over 1.1 million offers from AT&T, Verizon, EarthLink and CenturyLink in 45 cities; the income analysis covered 38 cities. Where speeds varied, lower-income neighborhoods got worse deals in 92% of cities, and people of color in 66%. Historically redlined areas fared worst
- Frame: "your provider has been found to…" · How: high · ⚑ finances · Needs: ACS income by ZIP
- Candidate: targeting statement when the provider is one of the four and the ZIP's income is below the city's median

**B-02 · How accurate IP location is in the US** (secondary track, T1-31)
- Source: [MaxMind accuracy page](https://www.maxmind.com/en/city_accuracy); [arXiv 2105.13389](https://arxiv.org/pdf/2105.13389.pdf)
- Research + vendor · About 62% of US IPs are placed within 50 km and 31% in the wrong city (MaxMind GeoIP City, undated). Saxon & Feamster 2021: home connections are more accurate (median 2.62 km in NYC with MaxMind's **paid** GeoIP2; paid versions often beat free ones, and this page uses free GeoLite2 data); mobile and business networks are worse, universities better
- Candidate: figure for T1-31's "within X miles". Supports state-only wording for mobile carriers (devlog 018) and suggests the same caution for business networks

**B-03 · Satellite internet means rural**
- Data: provider = Starlink / satellite (new provider type) · Groups: I · Inference: you most likely live somewhere rural, without cable or fiber
- Source: Recon Analytics and New Street Research via [Broadband Breakfast](https://broadbandbreakfast.com/study-with-2-7-million-subscribers-starlink-is-a-top-10-u-s-isp/) and [Fierce](https://www.fierce-network.com/broadband/starlink-outshines-cable-reliable-service-mostly-rural-footprint); urban growth per [Ookla via Fierce](https://www.fierce-network.com/broadband/starlinks-us-broadband-users-are-moving-beyond-rural-america-ookla)
- Industry research · Strength (two studies): Recon Analytics 2024: 85% rural; most switched from a small rural provider or had none; 11% new to home internet. New Street Research 2026: 2.7M US subscribers, over 85% from mostly rural areas, 20% former cable customers. Urban share is growing
- Frame: "you most likely…" · How: medium · Needs: add satellite providers to the provider table
- Candidate: new T1-32 network type

**B-04 · Fiber no longer signals income** (guard)
- Source: Cowen survey via [Fierce](https://fierce-network.com/broadband/fiber-increasingly-affordable-option-residential-consumers-cowen)
- Industry survey (n > 1,200) · Fiber subscribers averaged about $83,000 household income vs. $85,000 for non-subscribers
- Candidate: **guard**. Don't use a fiber provider as an income signal

**B-05 · VPNs are common now**
- Source: [Security.org](https://www.security.org/resources/vpn-consumer-report-annual/), [NordVPN survey](https://nordvpn.com/blog/nordvpn-usage-survey-us/), [All About Cookies](https://allaboutcookies.org/vpn-usage-survey)
- Commercial surveys · 42% of US adults use a VPN for personal or work purposes, up from 32% in 2025 (Security.org, Aug 2026, n = 1,008); higher among adults under 30
- Candidate: wording check on T1-33. A VPN alone isn't unusual, so T2-F should keep needing a second privacy signal (it does)

**B-06 · Who uses library internet** (secondary track, T2-B library path)
- Source: [Pew 2016](https://www.pewresearch.org/internet/2016/09/09/library-usage-and-engagement/), [Pew 2015](https://www.pewresearch.org/internet/2015/09/15/who-uses-libraries-and-what-they-do-at-their-libraries/), [Pew 2013](https://www.pewresearch.org/internet/2013/01/22/part-3-technology-use-at-libraries/)
- Research, dated · People using library computers and Wi-Fi skew young, Black, female and lower income (2016). The 2013 report points the other way on income
- Candidate: weak support for T2-B's library path; needs a newer source

#### D · Device hardware

**B-07 · Mac owners: higher income and education** (supports A-03, T2-A)
- Source: NPD 2009 and Hunch 2011 via [GOOD](https://www.good.is/articles/the-real-difference-between-macs-and-pcs-macs-are-much-richer) and [Digital Trends](https://www.digitaltrends.com/computing/mac-vs-pc-user-differences-fit-stereotypes-study-shows/)
- Industry surveys, dated, self-selected · 36% of Mac users reported household income over $100K vs. 21% of PC users (2009). 67% vs. 54% had a college degree (2011)
- Candidate: possible device path for T2-A (Mac + another group). Needs a current source

**B-08 · Android is not a low-income signal** (guard)
- Source: [Pew 2013](https://pewresearch.org/short-reads/2013/06/29/as-it-turns-6-a-look-at-who-uses-the-iphone-no-not-everybody); Bertrand & Kamenica via [TechSpot](https://www.techspot.com/community/topics/owning-an-iphone-is-the-best-indicator-of-wealth-claims-research.247673); App Science Labs via [Marketing Dive](https://www.marketingdive.com/press-release/20190716-sabios-app-science-labs-finds-apps-location-phone-price-mobile-indica)
- Research · Android ownership was roughly flat across incomes (Pew); owning Android predicted income only weakly (59.5%, near chance). Phone *price* tracks a ZIP code's income (press release only)
- Candidate: **guard**. Never infer low income from Android alone; T1-07 (memory ≤ 2 GB) stays the low-cost signal

**B-09 · Prepaid plans: not detectable**
- Source: [Survey Practice 2025](https://www.surveypractice.org/article/150272-bridging-the-gap-harnessing-prepaid-cell-samples-to-reach-traditionally-underrepresented-demographics); [YouGov](https://business.yougov.com/content/36097-closer-look-pre-paying-mobile-consumer)
- Research · Prepaid users skew younger, lower-income (half earn under 75% of the median), renters, Hispanic and Black
- Candidate: none. Prepaid brands (Metro, Cricket, Boost) usually appear under their parent network's name, so the page can't tell them apart. Check the ASN data before ruling it out completely

**B-10 · Windows 10 after end of support** (secondary track, T1-06)
- Source: [StatCounter US](https://gs.statcounter.com/windows-version-market-share/desktop/united-states-of-america/); HP via [Windows Latest](https://windowslatest.com/2026/08/11/5-years-later-windows-10-refuses-to-die-and-microsoft-just-cant-push-holdouts-to-windows-11)
- About 15% of US desktop Windows page views still come from Windows 10 (StatCounter, Oct 2026; Windows 11 84%); HP says at least 3 in 10 PCs in its installed base run it
- Candidate: `[STAT]` for T1-06 ("about 1 in 7 US Windows users"). Not an income signal on its own

**B-11 · Data saver is rare in the US** (secondary track, T1-08)
- Source: [Tim Kadlec 2019](https://timkadlec.com/remembers/2019-08-29-save-data-usage); [DebugBear](https://www.debugbear.com/blog/save-data-adoption)
- Industry data, dated · 20% of Shopify requests from India and Brazil carried the header; about 4% of sessions on one site, 1.7% in DebugBear's sample (the 28% worldwide figure wasn't confirmed and is dropped)
- Candidate: in the US it's an unusual setting, which supports T1-08 as a deliberate choice. Also weak support for T2-D (a device set up abroad)

**B-12 · Gaming hardware: no demographic source.** The Steam survey records hardware only. Gap.

Battery: see A-40.

#### T · Time and behavior

**B-14 · Popular sites record this same behavior**
- Data: mouse, scroll, typing (B recorder, T1-27) · Groups: T · Inference: about what's done with this kind of data
- Source: Princeton CITP, ["No Boundaries," 2017](https://blog.citp.princeton.edu/2017/11/15/no-boundaries-exfiltration-of-personal-data-by-session-replay-scripts); [follow-up, 2018](https://blog.citp.princeton.edu/2018/01/12/website-operators-are-in-the-dark-about-privacy-violations-by-third-party-scripts)
- Research · Rel.: shown · Strength: session-replay scripts on 482 of the top 50,000 sites, and recording seen on 8,000 sites in the data release. They capture keystrokes, mouse movement and scrolling; some captured passwords and medical details
- Frame: "this is the kind of data…" · How: medium–high · Needs: have
- Candidate: sentence in T1-27, alongside A-06

**B-15 · Night owls and personality: too weak**
- Source: Buzoku et al. 2025 meta-analysis; [Lan et al. 2024](https://pmc.ncbi.nlm.nih.gov/articles/PMC11348206)
- Research · Evening types score slightly lower on conscientiousness; other traits near zero. One late visit doesn't establish a chronotype
- Candidate: **none**

**B-16 · Reading speed and reading level**
- Data: reading time, scrolling (B) · Groups: T
- Source: [Google Research 2021](https://www.research.google/blog/predicting-text-readability-from-scrolling-interactions/) (518 participants)
- Research · Scroll speed and read time differed between beginner, intermediate and advanced readers. **No link to formal education found**
- How: low · ⚑ education · Candidate: none now. Would need text of known difficulty on the page

**B-17 · Cursor hesitation**
- Source: [AMCIS 2015](https://aisel.aisnet.org/amcis2015/HCI/GeneralPresentations/8); [Fisher, *Management Science* 2023](https://pubsonline.informs.org/doi/fpi/10.1287/mnsc.2022.4598)
- Research · Cursor paths show when price starts to affect a choice. Uncertainty peaks at *moderate* hesitation, so "more hesitation = less sure" is wrong
- Candidate: background for A-06. Not a statement on its own

#### L / Z · Locale and time zone

**B-18 · A clock that doesn't match your connection is a fraud flag**
- Data: time zone vs. connection time zone (T1-34) · Groups: Z, I · Inference: fraud systems would score you as riskier right now
- Source: [Microsoft Dynamics 365 Fraud Protection](https://learn.microsoft.com/ro-ro/dynamics365/fraud-protection/df-attribute); [Fingerprint](https://docs.fingerprint.com/docs/geolocation); [SEON](https://seon.io/resources/real-time-risk-data-fraud-prevention/)
- Industry practice · Rel.: shown (documented features) · The clock-vs.-IP time zone mismatch is a standard field in fraud scoring and is treated as a sign of masking
- Frame: "fraud-detection systems…" · How: high · Needs: have
- Candidate: sentence in T1-34: "Fraud-detection systems flag exactly this mismatch, so a purchase made now is more likely to face extra checks."

**B-19 · Ad systems read your language setting**
- Source: [Google Ads language targeting](https://support.google.com/google-ads/answer/1722078); [Campaign Manager 360](https://support.google.com/campaignmanager/answer/7008193)
- Industry · Browser language is one signal Google Ads uses (alongside location and history). Campaign Manager 360 serves only to browsers set to the chosen languages. Google Search drops its campaign language setting in Sept 2026
- How: low–medium · Candidate: optional clause on T1-11

**B-20 · A Spanish-first browser suggests an immigrant**
- Data: Spanish as first language (T1-11) · Groups: L (+ W, I) · Inference: you're more likely an immigrant than US-born
- Source: [Pew 2012, language use among Latinos](https://www.pewresearch.org/hispanic/2012/04/04/iv-language-use-among-latinos/); [Pew 2023](https://www.pewresearch.org/race-and-ethnicity/2023/09/20/latinos-views-of-and-experiences-with-the-spanish-language/)
- Research, dated · Strength: 61% of immigrant Hispanic adults are Spanish-dominant, vs. 8% of the second generation; 69% of the third generation are English-dominant. Assumes a Spanish-first browser ≈ Spanish-dominant, which needs care
- Frame: "you're more likely…" · How: high · ⚑ immigration · Needs: have
- Candidate: strengthens T2-C and T2-D. Needs a current Pew figure and the user's call on wording

#### W · Installed software

**B-21 · Fonts reveal software**
- Source: [Fifield & Egelman 2015](https://rd.springer.com/chapter/10.1007/978-3-662-47854-7_7); [John D. Cook](https://www.johndcook.com/blog/2019/02/04/font-fingerprinting/)
- Research + commentary · Font sets reveal installed software. Common software (Office) identifies little; rare software (e.g., Mathematica) identifies a lot
- Candidate: supports the method behind T1-17/T1-18. **Still no source linking particular fonts to occupation**. Gap

Voices and keyboard layout: no new sources beyond Pass A.

#### P · Privacy tools

**B-22 · Do Not Track is ignored and makes you easier to single out**
- Source: [EFF](https://www.eff.org/issues/do-not-track-archived); [Cover Your Tracks](https://coveryourtracks.eff.org/about); [Open University](https://www.open.edu/openlearncreate/mod/page/view.php?id=201467)
- Commentary · Most sites and trackers ignore DNT (EFF, Cover Your Tracks); DNT is one of the attributes it measures. Eckersley 2010 (✓): at best 1 in 286,777 browsers share a fingerprint; 83.6% were unique
- How: medium · Candidate: wording for T1-23's DNT branch

**B-23 · Global Privacy Control is legally binding in some states**
- Data: GPC (T1-23) + state (T1-31) · Groups: P, I · Inference: in your state, sites must treat this as an opt-out of data sales
- Source: [California AG, Sephora settlement 2022](https://oag.ca.gov/node/556528); [CPPA 2026](https://cppa.ca.gov/meetings/materials/20260806_07_02.pdf); [Goodwin, 2025 multistate sweep](https://www.goodwinlaw.com/en/insights/publications/2025/09/alerts-technology-dpc-multistate-privacy-enforcement-sweep)
- Regulator action · Rel.: shown · Strength: Sephora paid $1.2M for ignoring GPC. California, Colorado and Connecticut ran a joint GPC enforcement sweep in 2025 and require honoring it; reports put the total at about a dozen states (Delaware, Montana, Nebraska named in secondary sources; full list unverified)
- Frame: observed + law · How: medium–high · Needs: a state list (bundle)
- Candidate: state-specific sentence in T1-23; list to verify against each statute

**B-24 · Searching for privacy tools got people flagged**
- Source: XKeyscore reporting, 2014 ([Schneier](https://www.schneier.com/blog/archives/2014/07/nsa_targets_pri.html), [PCWorld](https://www.pcworld.com/article/2450940/secret-code-indicates-nsa-tracks-users-of-privacy-tools-report-says.html))
- Government use, dated, source unconfirmed · NSA rules flagged people who visited torproject.org or searched for Tails
- Candidate: optional sentence for T1-22 (Tor)

#### A · Accessibility

**B-25 · Dark mode: no base rate.** Nielsen Norman Group (n = 115) found about a third each prefer dark, light or both ([NN/g](https://nngroup.com/articles/dark-mode-users-issues)); other figures come from unsourced aggregators. Confirms dark mode stays a non-inference. Contrast and forced colors: see A-30.

#### H · History

**B-26 · Where you came from hints at your age**
- Data: referrer domain (T1-29) · Groups: H · Inference: likely age range
- Source: [Pew, Americans' Social Media Use 2025](https://www.pewresearch.org/internet/2025/11/20/americans-social-media-use-2025/)
- Research · Strength (✓ 2026 fact sheet, ages 18–29 / 65+): Reddit 40% / 6%, TikTok 65% / 11%, Instagram 79% / 21%. Facebook (69–59%) and YouTube (95–65%) are used by a majority in all age groups
- Frame: "people who use [Reddit] skew young…" · How: medium · Needs: have (in-app browsers often strip the referrer)
- Candidate: clause on T1-29 for Reddit, TikTok and Instagram referrers. No under-18 statements (devlog 021)

**B-27 · Search-engine users: no reliable profile.** DuckDuckGo users are about 70% male per panel estimates ([MediaPost](https://www.mediapost.com/publications/article/208149/the-demographics-behind-duckduckgo.html), [Search Endurance](https://searchendurance.com/duckduckgo-statistics/)); age data conflicts. Candidate: none

#### New data
Nothing new beyond Pass A. B-16 would need text of known difficulty, and the B-09 check uses ASN data the page already has.

#### To check in primary sources before building (Pass B)
- The Markup's data (B-01): which ZIPs and providers, and whether it can be bundled
- Recon Analytics Starlink figures (B-03); Pew 2025 social-media table headers (B-26)
- A current Pew figure on Spanish dominance by generation (B-20)
- The current list of states that require honoring GPC (B-23)
- Whether prepaid brands have their own ASNs (B-09)

### Pass C · Combine (devlog 023)

**Method.** Attributes from Pass A × evidence groups, filled from A-xx, B-xx, C-xx and existing rules. An attribute with sourced, non-weak findings in **two or more independent groups** becomes a candidate Tier 2 conclusion (C-01 onward). Industry and bad-actor findings add *targeting sentences* to a conclusion but don't count toward its threshold. Nothing about minors; the teen guard on income stays (devlog 021).

**New sources found in this pass:**
- **Brokers' income guesses are often wrong.** Pew compared four voter-file vendors' modeled income with what people reported: only 30–46% were in the right income category ([Pew 2018](https://www.pewresearch.org/methods/2018/02/15/demographic-data/)). Profiles of lower-income people are sparser and less accurate ([IMC 2021](https://conferences.sigcomm.org/imc/2021/pdf/broker.pdf); [*Management Science* 2024](https://ideas.repec.org/a/inm/ormnsc/v70y2024i11p8003-8029.html))
- **Night work among nurses: ✗ withdrawn.** The cited page is a Korean nurses' study, not ACS data. No replacement found (one self-selected industry survey: about 11% of nurses work nights). C-05 has no base-rate source
- **Students and Macs.** 40% of college students use a Mac for school (Jamf / Vanson Bourne 2019, five countries, vendor-commissioned; [Jamf](https://www.jamf.com/resources/press-releases/new-research-finds-71-of-students-in-higher-education-today-use-or-would-prefer-to-use-mac/)). Too common to add anything to T2-H
- **Immigrants and phones bought abroad:** **no source found** (searched Pew and others). The T2-D timeframe stays unsupported at the step "phone bought abroad → moved with it"

#### Grid

Cells list the findings or rules linking each group to each attribute. **Bold** = counts toward a threshold. *Italic* = targeting sentence only (industry or bad-actor use). — = nothing found.

| Attribute | I · Connection | D · Device | T · Time | L/Z · Locale | W · Software | P · Privacy | A · Access. | H · History |
|---|---|---|---|---|---|---|---|---|
| Higher income | **ZIP income (ACS)**; B-04 guard | **A-01, B-07, T1-03/04/05**; A-15, B-08 guards | — | — | **T1-17** | — | — | — |
| Tight budget | **A-07, T1-32 library (B-06)**, ZIP income; *B-01, A-04* | **T1-07, T1-08 (B-11), T1-06 (B-10)** | — | — | — | — | — | — |
| How you'd be priced | *A-04, A-05, B-01* | *A-02, A-03, A-37, A-40* | *A-06, B-14* | *B-18* | — | — | — | — |
| Employer / at work | **T1-32 org**; *A-09, A-10* | **computer** | **weekday 9–5** | — | — | — | — | — |
| Industry | **network type (hospital, school, government, university)**; area industry (unsourced) | premium device (T2-J) | **work hours** | — | T1-17, T1-18 (unsourced) | — | — | — |
| Night shift | **hospital network** | **computer** | **midnight–5 AM (A-12, C-sources)** | — | — | — | — | — |
| Servicemember | **military network**; *A-11* | — | — | — | — | — | — | — |
| Student on campus | **university network** | Mac (too common) | **midnight–5 AM** | — | — | — | — | — |
| Rural | **satellite (B-03)**; USDA RUCA (same group) | — | — | — | — | — | — | — |
| Language community ⚑ | ZIP language share (ACS) | — | — | **T1-11 (A-22)** | **T1-13, T1-30** | — | — | — |
| Immigrant ⚑ | **in the US** | **international model (T2-D)**, release year (A-26) | — | **B-20** | **T1-13, T1-30** | — | — | — |
| Traveling | **connection country** | — | — | **language + clock agree** | — | — | — | — |
| Hiding from trackers | **T1-33**; *B-23 state law* | — | — | — | — | **T1-20 to 23**; *B-22, B-24* | — | — |
| Age range | — | (teen guard only) | — | — | — | — | — | B-26 |
| Disability ⚑ | — | — | — | — | T1-25 (unsourced) | — | **A-30** | — |
| Health ⚑ | *hospital (A-35)* | — | A-33 (too weak) | — | — | — | — | — |
| Politics, religion, sexuality, gender, parenthood, job loss | — | — | — | — | — | — | — | — |

#### Candidates

**C-01 · Income band** · extends T2-A (location path) · ⚑ finances
- Groups: D (premium device: A-01 iPhone, B-07 Mac, T1-03/04/05) + I (ZIP median income, ACS) (+ W, T1-17, optional third)
- Guards: no reading from an iPhone on a school network or during school hours (A-15); fiber isn't an income signal (B-04); Android isn't a low-income signal (B-08); premium device in a low-income ZIP → no conclusion, feed C-08 (likely industry) instead (as planned)
- Wording: "Your [MacBook Pro] and the median income where you live ([$X]) put you most likely in a household earning [$X–Y]." Add an honesty sentence (new source above): "Data brokers make this same guess about you, and they're wrong more often than right: in one test, their income estimates put only 30–46% of people in the right bracket." Optional targeting sentence on Macs (A-03)
- Confidence: Likely · Needs: ACS by ZIP; a defensible way to combine device and area (still a `?`)

**C-02 · Tight budget, with how it's used against you** · extends T2-B · ⚑ finances
- Groups: D (T1-07 low memory; data saver T1-08, a rare deliberate setting in the US, B-11) + I (mobile-only at home hours A-07, library network B-06, or a low-income ZIP)
- Targeting sentences: broker segments "Hard Times," "Credit Crunched: City Families" (A-08); if the provider is AT&T, Verizon, EarthLink or CenturyLink in a low-income ZIP, "you're likely paying the same as richer neighborhoods for slower internet" (B-01); location pricing (A-04)
- Caveat: being on cellular at home hours doesn't prove there's no home broadband (A-07), so that path needs a second I signal or the ZIP
- Confidence: Likely · Needs: ACS by ZIP

**C-03 · How you'd be priced right now** · **new** Tier 2 (targeting composite)
- Not a hidden fact but a sum of documented practices, each triggered by an observed signal. Fires when signals from **two or more groups** apply: D (Mac → pricier hotels shown first, A-03; phone → pricier products, A-37; battery under 20% and not charging → more willing to pay surge, A-40), I (ZIP-based prices, A-04), Z (clock vs. connection mismatch → fraud flag, B-18), T (mouse behavior used in pricing, A-06)
- Wording: "Sites that adjust prices would read you like this: [a Mac user, the kind Orbitz showed pricier hotels first]; [your battery is at 12%, which Uber found makes people more willing to pay surge prices]; [your clock and connection disagree, which fraud systems flag]."
- Confidence: Strong for "these practices exist", but never a claim that *this* site or any particular site is charging the visitor more
- Needs: have (ZIP part needs ACS)

**C-04 · At work at [employer]** · extends T2-G
- Groups: I (organization network) + D (computer) + T (weekday 9–5), as built
- New variants:
  - **Government network** (new provider type, A-10): "You're on a [state government] network during working hours. You most likely work in government, which makes you the audience lobbying and advocacy firms buy IP-targeted ads to reach."
  - **Any employer:** the sales-software sentence (A-09)
- Caution: IP location is less accurate on business networks (B-02); say "registered to", not "located at"
- Confidence: Likely

**C-05 · Night shift at the hospital** · **new** Tier 2 · ⚑ health (context)
- Groups: I (hospital network) + T (midnight–5 AM) + D (computer)
- Readings: on a hospital network at night, a **computer** suggests staff on a night shift (19% of RNs work evenings or nights; most RNs work in hospitals). A **phone** fits a patient, visitor or staff member equally, so make no conclusion on a phone
- Wording: "You're on [Mercy Hospital]'s network at [3:10 AM] on a computer. You're most likely working a night shift there."
- Targeting sentence: hospital websites have leaked visitors' appointment details to Facebook (A-35)
- Gap: no source that hospital computers at night are mostly staff-operated. Logically strong, but unsourced
- Confidence: Likely

**C-06 · Likely industry from the network** · replaces T2-J's area path as the main route
- Groups: I (network type) + T (working hours) (+ D computer)
- Hospital → healthcare; school district → education; university → higher education; government → public sector; military → armed forces. Hospital, school and university are already in the provider table; government is new (C-04). Stronger than the area-based path, which has no person-level source
- Wording: "On [Lincoln Unified School District]'s network on a weekday morning, on a computer: you most likely work in education."
- Ethics: school networks are mostly used by students, including minors. Fire only on a **computer during staff hours**, and never conclude anything about a student (devlog 021). Needs the user's review
- Area path (premium device in a low-income ZIP → best-paid local industry) stays Planned and unsourced
- Confidence: Likely (network + hours)

**C-07 · Recent immigrant** · extends T2-D · ⚑⚑ immigration
- Groups: L (Spanish or another language first; B-20: 61% of Spanish-dominant Hispanic adults are immigrants) + D (international model code) + I (connecting from the US) (+ W, local voices or keyboard)
- Timeframe: phone release year (T1-01) + replacement cycle about 2.5 years (A-26) → "most likely within the last [3] years". Weak link: **no source** that immigrants bring their phones with them (searched). Keep alternative readings in the text (visitor, relative's phone, device bought abroad)
- Targeting sentences: immigration enforcement buys ad-tech and location data (A-25, "this is the kind of data"); impersonation scams aimed at Spanish speakers (A-23)
- Confidence: Likely (immigrant) / Weak (timeframe; must not count as Strong)
- Needs: the user's call on wording; current Pew figures

**C-08 · Language community** · extends T2-C · ⚑
- Groups: L (T1-11) + W (T1-13, T1-30) (+ I, ZIP language share)
- `[STAT]`: about 92% of people who speak Spanish at home are Hispanic or Latino (A-22, 2011 data)
- Targeting sentences: Facebook labeled ethnicity from behavior and let advertisers exclude by it from housing ads (A-24); geographic pricing has charged Asian customers more (A-05, only when the language is Chinese, Korean, Vietnamese, etc. and the ZIP fires)
- Confidence: Likely

**C-09 · Traveling** · extends T2-I
- Groups: L + Z (agree) + I (another country), as built
- Targeting sentences: hotel sites change prices by where you connect from (A-37); the mismatch is a fraud flag (B-18)
- Confidence: Likely

**C-10 · Hiding, and what it costs** · extends T2-F
- Groups: P (two privacy signals, one blocking) (+ I, the visitor's state)
- Additions: DNT is ignored and makes the browser easier to single out (B-22); in states that require it, sites must honor GPC (B-23); a VPN alone is common (B-05), so the two-signal rule stays; Tor and privacy-tool searches have drawn surveillance attention (B-24, optional)
- Confidence: Strong (observed)

**Single-group, stays Tier 1 (with targeting sentences):** servicemember (I, A-11); rural via satellite (I, B-03, with RUCA in the same group); age range from referrer (H, B-26). Student on campus (T2-H) is unchanged.

**No candidate:** disability (A-30 is one group; T1-25 is unsourced, so T2-E stays at risk); health beyond hospital context; politics, religion, sexuality, gender, parenthood, job loss.

#### To check (Pass C)
- Pew 2018 voter-file income accuracy figures (C-01)
- A current source on night work among hospital staff (C-05)
- Any source on immigrants keeping phones bought abroad (C-07)
- A way to combine device and ZIP income into a band (C-01): the method, not just the inputs

### Pass D · The advertiser's view and risky combinations (devlog 024)

Same format and caveats as earlier passes (figures come from search summaries). Part 1 (M-xx) weighs industry sources: what advertisers and marketers *think* and do, accurate or not. Part 2 (R-xx) looks for combinations that put someone at risk. Risk wording describes the danger, never how to exploit it. Nothing about minors.

**Strongest:** M-02, M-03, M-05, M-10 (advertiser view); R-01, R-02, R-03, R-07, R-09 (risk).

#### Part 1 · How advertisers would read this visitor

**M-01 · Everything this page sees goes out in ad auctions**
- Data: user agent, device make and model, OS, language, IP, location, connection type, carrier · Groups: D, L, I
- Source: IAB OpenRTB 2.6 device object ([IAB Tech Lab](https://github.com/InteractiveAdvertisingBureau/openrtb2.x); [Google's OpenRTB spec](https://developers.google.com/authorized-buyers/rtb/downloads/openrtb-proto)); [ICCL 2023](https://iccl.ie/?p=13455)
- Industry standard (✓ spec read) · The OpenRTB 2.6 device object includes user agent, IP, device type, make, model, OS and version, screen size and pixel ratio, language, carrier, connection type, advertising ID, Do Not Track, and a geo object (coordinates, country, region, city, ZIP, UTC offset)
- How: medium · Candidate: framing sentence for the profile: "When a site shows ads, much of what's listed above is sent to the companies bidding to show you one."

**M-02 · Advertisers pay more to reach iPhone users**
- Data: iOS (T1-02) · Groups: D
- Source: [Appodeal Q4 2024](https://appodeal.com/the-mobile-ecpm-report-updated-q4-2024-view); [Singular quarterly reports](https://www.singular.net/quarterly-report-2025-q2/); PropellerAds (Aug 2026, via search; network-wide figure)
- Industry data · Rel.: shown, volatile · Strength: "iOS consistently had higher eCPM than Android" (Appodeal, ✓). The 1.75× figure (PropellerAds) is unverified; don't quote a number until checked. The gap swings quarter to quarter
- Frame: "advertisers pay…" · How: high · Needs: have
- Candidate: targeting sentence on T1-02 ("Advertisers pay more to show you an ad than they'd pay for an Android user.")

**M-03 · Your ZIP code is an income tier in Google Ads**
- Data: ZIP (T1-31) · Groups: I · Inference: advertisers can bid up for you or leave you out based on your area's income
- Source: [Google Ads demographic targeting](https://support.google.com/google-ads/answer/2580383); [Digital Position](https://digitalposition.com/resources/blog/ppc/how-does-google-ads-determine-household-income-hhi-targeting/)
- Industry practice · Rel.: shown (documented feature) · Google groups US areas by IRS income data into tiers (top 10%, 11–20% … lower 50%). Advertisers can bid more or exclude tiers; some sources say it now uses more than the ZIP. ZIP targeting is barred for housing, employment and credit ads, but income tiers are not listed as restricted
- Frame: "in Google's ad system, your area…" · How: high · Needs: IRS income by ZIP (public; bundle) or ACS
- Candidate: sentence attached to T1-31 or C-01: "In Google Ads, [your area] falls in the [top 10%] household-income tier. Advertisers can pay more to reach you there, or leave you out."

**M-04 · 650,000 labels**
- Source: [The Markup 2023](https://themarkup.org/privacy/2023/06/08/from-heavy-purchasers-of-pregnancy-tests-to-the-depression-prone-we-found-650000-ways-advertisers-label-you); [Cracked Labs, "The Xandr File"](https://wolfie.crackedlabs.org/en/xandrfile)
- Industry (published by Microsoft's ad platform itself) · Segments included "heavy purchasers" of pregnancy tests, depression-related categories, consumer credit and military groups
- How: medium · Candidate: framing for the profile or explanatory text

**M-05 · Marketers rank Hispanic Americans by "acculturation"**
- Data: language and its order (T1-11), W · Groups: L, W · Inference: the industry has a ready-made tier for you
- Source: Claritas Hispanicity release notes ([2025](https://claritas360.claritas.com/knowledgecenter/help/content/claritas%20360/news_and_info/2025/2025/claritas%20culturecode%20hispanicity%20distributions%202025%20release%20notes.pdf)); [Lotame Hispanic segments](https://resources.lotame.com/hubfs/2020%20LDX%20Marketing/LDX_HispanicSegments_FINAL2020.pdf); [Acxiom Personicx Hispanic](https://www.acxiom.com/wp-content/uploads/2020/07/ac-1079-19-fs-personicx-hispanic.pdf)
- Industry · Rel.: unproven for an individual. Lotame (✓) sells segments by language (Spanish, English, Portuguese, Bilingual), acculturation (1st, 2nd, 3rd generation) and country of origin (20 countries). Claritas's HA1–HA5 acculturation codes and Acxiom's 55 segments come from search summaries only (pages blocked or not reached)
- Frame: "marketers sort…" · How: high · ⚑ ethnicity, immigration · Needs: have
- Candidate: targeting sentence in C-08/C-07: "Marketers sort Hispanic Americans into tiers from 'English dominant, third generation or later' to 'unacculturated', and sell segments by generation and country of origin. A browser set to Spanish first is the kind of signal those labels are built on."

**M-06 · Your employer's "intent" is sold to vendors**
- Data: organization network (T1-32) · Groups: I (+ T)
- Source: [Bombora Company Surge](https://bombora.com/intent/); [Bombora on sales use](https://bombora.com/blog/how-bomboras-intent-data-fuels-b2b-sales-activities/)
- Industry · Rel.: shown (product) · A co-op of "thousands of media destinations" tracks what each company reads and flags "surges" (the last 3 weeks vs. a 12-week baseline) across 25,300+ topics. Sold to sales teams (third-party guide: about $25,000/year). How visits are tied to companies isn't documented in what I found (likely IP, as in A-09)
- How: medium–high · Candidate: sentence in T2-G with A-09: "Data co-ops track what each company's staff read online and sell 'surges' in interest to vendors."

**M-07 · Lenders aim at the financially stretched**
- Source: [Media Matters 2022 (TikTok)](https://www.mediamatters.org/tiktok/tiktok-letting-payday-lenders-prey-financially-vulnerable-users); [Upturn, "Led Astray," 2015](https://upturn.org/static/reports/2015/led-astray/files/Upturn_-_Led_Astray_v.1.0.pdf); [Pew Trusts 2014](https://www.pewtrusts.org/-/media/assets/2014/10/payday-lending-report/fraud_and_abuse_online_harmful_practices_in_internet_payday_lending.pdf)
- Industry / bad-actor · Cash-advance ads targeted people living "paycheck to paycheck"; online lead generators sold borrowers' applications on, including into states where payday loans are illegal; 30% of online payday borrowers report threats. **Late-night ad timing: anecdotal only**
- Candidate: sentence in C-02 alongside A-08

**Cross-references (Pass A advertiser findings):** Mac users shown pricier hotels (A-03); battery and surge pricing (A-40); employer lookup (A-09); lobbying audiences (A-10); "ethnic affinity" (A-24); browser-based hiring scores (A-14); brokers' income guesses often wrong (Pass C sources).

**M-10 · Your ad profile** · **new** composite (parallel to C-03)
- Assembles the labels an advertiser would attach, each from a fired signal with a source: price tier from the device (M-02, A-01, B-07), income tier from the ZIP (M-03), language or acculturation segment (M-05), employer and intent if on an organization network (A-09, M-06), "hard to reach" if privacy tools fire (T2-F). Fires when **two or more groups** contribute
- Wording: "Here's roughly how an ad system would file you: [iPhone user: costs more to reach] · [top-10% income area] · [Spanish-language segment] · [on Acme Corp's network]. Brokers' versions of these labels are often wrong (in one test, their income guesses were right 30–46% of the time), but they're still used."
- Confidence: Strong that the practices exist; never claims a specific company has filed *this* visitor
- Needs: IRS or ACS income by ZIP

#### Part 2 · Combinations that put someone at risk

**R-01 · Narrowed to a handful of people**
- Combination: organization network (I) + city or ZIP (I) + device model (D) + language (L), especially an uncommon language or device · Exploited by: anyone holding this visit record plus one other dataset (staff directory, social profiles)
- Source: [Rocher, Hendrickx & de Montjoye, *Nature Communications* 2019](https://pmc.ncbi.nlm.nih.gov/articles/PMC6650473) (15 attributes re-identify 99.98% of Americans, modeled); [Sweeney 2000](https://dataprivacylab.org/projects/identifiability/paper1.pdf) (ZIP + birth date + sex: up to 87%; Golle's later estimate: 63%); [EFF Panopticlick](https://coveryourtracks.eff.org/about) (browser fingerprints: at best 1 in 286,777 share one)
- Research · How often it fires: whenever an organization network is detected; strongest with an unusual device or language
- Wording: "Your employer's network, your city and a [Pixel 8 set to Korean] together narrow you to very few people. Matching this against a staff directory could be enough to name you." The page can't count the crowd, so no number is given
- How: high · Needs: have · Caveat: re-identification figures use demographics like birth date, not these signals. The principle carries over, but no source measures this exact combination

**R-02 · Your employer can see this visit**
- Combination: organization network (I) + working hours (T), i.e. T2-G firing · Exploited by: the employer
- Source: ExpressVPN survey of 1,500 US employers, Sept 2024, via [Jibble](https://www.jibble.io/news/employee-online-monitoring) (original page gone): 74% use online monitoring and 74% log web browsing (vendor-commissioned)
- Industry survey · Rel.: shown, but the vendor has an interest
- Wording (in T2-G): "About three in four US employers log the websites staff visit. [Acme] can most likely see you came here, and when."
- How: high · Needs: have

**R-03 · Officials and servicemembers: a security target**
- Combination: military or government network (I) + device (D) + location (I) · Exploited by: foreign intelligence services, blackmailers
- Source: [ICCL, "America's hidden security crisis," 2023](https://iccl.ie/?p=13455) (✓ "U.S. military personnel and political decision makers are targeted using RTB"; RTB data sent to Russia and China; "Patternz" uses RTB to profile 5 billion people. Judges and live location weren't on the summary page); [Duke 2023](https://techpolicy.sanford.duke.edu/wp-content/uploads/sites/4/2023/11/Sherman-et-al-2023-Data-Brokers-and-the-Sale-of-Data-on-US-Military-Personnel.pdf) (A-11); [The Register](https://www.theregister.com/2023/11/16/online_ad_auction_data_risks/). Google disputes the ICCL's claims
- Research / investigation · Wording (on military and government networks): "Researchers found ad-auction data used to target US military personnel and political decision makers, and sent to firms in Russia and China."
- How: high · Needs: have (government type from C-04)

**R-04 · Reproductive health: recorded, not to be inferred**
- Combination that would matter: a clinic or hospital network, or a connection in a different state from home, in a state with an abortion ban · Exploited by: anti-abortion advertisers, prosecutors
- Source: [Vice 2022, SafeGraph](https://www.vice.com/en/article/location-data-abortion-clinics-safegraph-planned-parenthood/) (a week of visitor data for 600+ Planned Parenthood sites cost about $160); [Massachusetts AG vs. Copley, 2017](https://www.thedrum.com/news/2017/04/04/advertiser-barred-geo-targeting-anti-abortion-ads-landmark-ruling) (anti-abortion ads geofenced around clinics); [Guttmacher 2024](https://www.guttmacher.org/news-release/2025/guttmacher-institute-releases-full-year-us-abortion-data-2024) (155,000 people crossed state lines, 15% of abortions in states without total bans); [Pregnancy Justice 2025](https://www.pregnancyjusticeus.org/wp-content/uploads/2025/09/Pregnancy-as-a-Crime-An-Interim-Update-on-the-First-Two-Years-After-Dobbs.pdf) (at least 412 pregnancy-related prosecutions in two years after Dobbs; the role of digital evidence wasn't confirmed)
- Bad-actor use · ⚑⚑ health
- Candidate: **no person-level inference.** The page can't identify clinic networks, and a time zone can't tell which state is home. Possible explanatory content only (what location data has been used for). The user decides

**R-05 · Immigrant + location** (strengthens C-07)
- Combination: Spanish-first browser (L) + international model phone (D) + US city or ZIP (I) · Exploited by: immigration enforcement (buys ad-tech and location data, A-25); impersonation scammers (A-23); marketers' acculturation tiers (M-05)
- Wording stays at "this is the kind of data…" · ⚑⚑ · Needs the user's call (as C-07)

**R-06 · Lists of vulnerable people sold to scammers**
- Combination: tight budget (C-02) or Spanish-language community (C-08) · Exploited by: fraud rings
- Source: [US DOJ 2021, Epsilon](https://www.justice.gov/opa/pr/marketing-company-agrees-pay-150-million-facilitating-elder-fraud-schemes): Epsilon paid $150M after its unit sold data on 30M+ consumers to fake sweepstakes and astrology schemes (2008–2017), which hit the elderly and vulnerable hardest; two employees were sentenced
- Enforcement · Wording: "Data brokers have sold lists of people in exactly this situation directly to scammers; one paid $150 million to settle charges." Age can't be inferred here (A-19), so no elderly-specific statement
- How: medium–high

**R-07 · Anyone who gets you to open a link learns this much**
- Combination: home internet provider (I) + city or ZIP (I) (+ late-night visit, T) · Exploited by: stalkers, abusive partners, harassers
- Source: IP accuracy on home connections (B-02: median 2.62 km with paid data; free data like this page's is less precise); [NNEDV Safety Net](https://nnedv.org/content/technology-safety/) (tech abuse in domestic violence; the "97%" figure isn't on this page and is dropped); VPN as protection ([UCI DV clinic safety plan](https://www.law.uci.edu/academics/real-life-learning/clinics/dvc/pdfs/Technology-Abuse-Safety-Plan.pdf))
- Research + advocacy · How it works (no exploit detail): any site or link a person opens receives their IP address, which is how this page knows the visitor's area
- Wording (on T1-31, home networks only): "Any site or link you open learns this much. On a home connection, paid location services can often place you within a few miles of where you live, which is why domestic-violence advocates recommend a VPN for people at risk."
- How: high · Needs: have

**R-08 · Hiding makes you stand out** (cross-reference): privacy tools draw fraud flags (B-18), make the browser more distinctive (B-22) and have drawn surveillance attention (B-24). Already in C-10.

**R-09 · Servicemember under financial strain**
- Combination: military network (I) + tight-budget signals (D), i.e. T1-32 military + T2-B · Exploited by: predatory lenders near bases (A-11), broker lists (A-08, R-06)
- Source: A-11 (DoD 2006: servicemembers disproportionately targeted by predatory lenders; brokers sold servicemember net worth). Security clearances: about half of DOHA clearance denials in a 2007 sample involved "Financial Considerations," the top issue ([ClearanceJobs](https://news.clearancejobs.com/2020/09/01/the-impact-of-delinquent-debt-on-security-clearances/), secondary; no current official figure)
- Wording: "On a military network, with a phone and settings that suggest you're watching costs: this is the profile predatory lenders near bases have targeted."
- How: high · Needs: have · Fires rarely

**R-10 · Patient on a hospital network**
- Combination: hospital network (I) + phone (D) (+ night, T) · Exploited by: ad platforms receiving health data (A-35), health-segment buyers (M-04, A-34)
- No conclusion (C-05 holds: patient, visitor or staff fit equally on a phone). Sentence only: "Hospital websites have leaked visitors' appointment details to Facebook, and ad platforms have sold health-related audience labels."

**No risk inference possible:** sexuality, religion and politics. No signal here supports them (A-27 to A-29). Recorded so they aren't proposed.

#### To check (Pass D)
- OpenRTB 2.6 device-object field list (M-01)
- Google Ads household-income method today (M-03)
- NNEDV "97%" figure (R-07)
- Security clearance denials and financial considerations (R-09)
- ExpressVPN survey method (R-02)

### Source check (devlog 025)

Every finding with a candidate was checked against its source: pages read directly, PDFs extracted and searched in full. "Candidate: none" items were skipped, as agreed. Wrong figures are corrected in place above; this table records the verdicts.

**Key:** ✓ verified · ✎ corrected in place · ~ partly verified (the claim holds; a detail is unconfirmed) · ✗ unverifiable (source blocked, gone or paywalled; **check again before building**)

| Verdict | Findings |
|---|---|
| ✓ | A-01, A-02, A-06, A-08, A-12, A-15, A-18, A-22, A-24, A-26, A-30, A-34, A-35, A-37, A-41, B-06, B-14, B-20, B-22, M-01, M-04, M-07, R-01, Pass C (Pew voter files, Jamf) |
| ✎ | A-05, A-07, A-09, A-11, A-32, A-36, A-39, B-01, B-02, B-03, B-05, B-10, B-11, B-26, M-02, M-05, M-06, R-02, R-03, R-04, R-07, C-05 base rate (withdrawn) |
| ~ | A-03, A-04, A-14, A-23, A-25, B-07, B-08, B-18, B-19, B-23, B-24, M-03, R-09 |
| ✗ | A-10, A-40, B-04, R-06; parts of A-04, A-25, B-07, B-08, M-05, R-04 (listed below) |

**Corrections that change what we'd say:**
- **A-08 is stronger:** all the segment names the Senate report was said to contain are confirmed, including "Rural and Barely Making It" and "Ethnic Second-City Strugglers"
- **A-02 is richer:** late-night orders and arriving via an ad were also lending risk signals (links to T1-16 and T1-29)
- **A-32 had the wrong citation:** corrected to White, Doraiswamy & Horvitz 2018 and White & Horvitz 2019
- **Location precision (B-02, R-07):** the 2.6 km figure used paid location data; this page uses free data, so the R-07 wording is softened
- **Newer figures:** smartphone-only by income (A-07: 29% under $30K in 2026), Windows 10 share (B-10: about 15%), social media by age (B-26: Reddit 40% of 18–29)
- **Dropped figures:** NNEDV "97%" (R-07), Save-Data 28% (B-11), Abmatic 1.2M sessions (A-09), Porch $8,068 (A-36), Hunch degree figures (B-07), the "1.75×" iOS premium (M-02, until checked), nurses' night work (C-05: no base rate)
- **Narrowed claims:** Princeton Review pricing is by area, not per customer (A-05); ICCL's report names military personnel and political decision makers, not judges (R-03); Guttmacher's 15% is of abortions in states without bans (R-04); 74% of employers log browsing, not 62% (R-02)

**Still unverified (check before building anything that uses them):**
- **A-10 lobbying audiences:** Rational 360 page gone (404), FiscalNote blocked (403). The user's own example; needs a working source
- **A-40 Uber battery:** Quartz blocked, TechRadar unreadable. Widely reported, but not read first-hand
- **R-06 Epsilon:** both DOJ pages returned empty. Search summaries of the DOJ release agree on $150M and 30M+ consumers
- **A-04 Staples figures:** the direction is confirmed (WTOP), but 42,000 ZIPs, the 90% figure and $59,900 vs. $48,700 are only in the paywalled WSJ original
- **A-25:** ICE's January 2026 request is confirmed (The Register); the 2025 PenLink purchase is not (Axios blocked)
- **B-04 fiber income** (Fierce blocked); **B-07** Hunch figures; **B-08** "Android is flat across incomes" (not on the Pew page)
- **M-03:** Google's tiers and bid controls are confirmed; the IRS data basis comes from secondary sources only
- **M-05:** Claritas codes and Acxiom's 55 segments (pages blocked); Lotame is confirmed
- **R-04:** Copley settlement (Mass.gov blocked); Pregnancy Justice figures (not fetched)
- **B-18:** Microsoft's time-zone-mismatch attribute (link landed on the wrong page); Fingerprint and SEON are confirmed

## 10. Process

- Run Pass A, then Pass B, then Pass C (§5); log every finding in §9
- The user reviews findings; nothing is built without sign-off
- The third-party rule applies only to services or new data points that would receive visitor data. Reference sources and locally bundled datasets don't receive any, so any source can be used; reliability decides the wording, not inclusion (§4)
- Afterwards: update test visitors (incl. IP data) and run them

## 11. Round 2 · Level 5–6 inferences (devlog 057)

**Why.** The impact tests (`tests/impact-tests.md`, devlog 055) showed that impact is limited by the inferences more than by the wording. The user set level 5–6 on an inference scale as the target (`PRODUCT.md` → "Engine copy, in three steps").

**The standard.**
- An inference may be uncertain or unreliable about the visitor. The industry label, the buyer or the harm must be documented, and is worded as *their* label or *their* use, not a fact about the visitor (§4: industry claim, bad-actor use)
- Alarming, documented uses of this kind of data are the point: the danger is in what's done with the information
- US only; signals the page already collects (§5 data groups, `data-audit.md` §1–4); no repeat-visit inferences (nothing is stored); the third-party rule still applies to anything new
- Sensitive categories (⚑) are framed as the danger and the organizations behind it

**Four parts.**
- **E0 · Re-sort earlier findings:** Pass A–D findings (§9) not built into the engine, rated against this standard
- **E1 · Broker and ad-system labels:** published segment catalogs and regulator reports, matched to the page's signals
- **E2 · Who buys:** documented buyers and uses of this kind of data, by kind of profile
- **E3 · How few share your setup:** whether published per-signal rarity figures support an honest "1 in N" estimate without a visitor database

**Findings format.** As §6, plus **Documented use:** who uses this kind of data and what was done to people with it. IDs: E0-nn, E1-nn, E2-nn, E3-nn.

**Process.** Findings logged below, then a source check, then a candidate list for the user. Nothing goes into `inference-map.md` or the engine without the user's sign-off.

### Findings

**How to read these.** Every finding below was reopened by an independent source check (devlog 057); its corrections are applied in place. Verdict after each title: ✓ confirmed, ~ partly supported and corrected here. Sources: **[1st]** read first-hand (page or PDF text), **[2nd]** secondhand (search summary, press coverage, or blocked). Abbreviations as in §9 (Groups, How, Rel.); **Use** = documented use. Visitor-level wording stays "their label" or "their use", never "you are in X" (§4).

#### Source check

| Part | ✓ | ~ | ✗ | ? |
|---|---|---|---|---|
| E0 (13 items) | 6 | 7 | 0 | 0 |
| E1 (25 items) | 9 | 16 | 0 (plus one wrong gap claim) | 0 |
| E2 (31 items) | 13 | 18 | 0 (several claims inside ~ items cut) | 0 |
| E3 (19 rows incl. method notes) | 7 | 11 | 1 (a quote not in its source, cut) | 0 |

- **Wrong gap claim (E1):** "no US ad-blocker segment" was wrong. Acxiom and Datonics sell them; added as E1-26
- **Checker additions:** E1-26 (ad-blocker segments), E2-32 (DHS inspector general report, now first-hand), E2-33 (Gravy breach: location inferred from IP addresses)
- **Resolved conflicts (E2 check):**
  - **Copley date is 2017.** The Massachusetts AG settled with Copley Advertising on 4 Apr 2017 (WBUR; mass.gov blocked); the campaigns ran in 2015. The FTC Mobilewalla complaint's "2018" is the FTC's error
  - **What Google gave ICE is unknown beyond "basic subscriber information."** The subpoena *demanded* card and bank numbers; TechCrunch's claim that Google handed them over goes beyond its source. Dates conflict: use "spring 2025"
  - **PenLink contract is $2.3M** ($2,284,750, sole source, Sept 2025–Sept 2026; HigherGov). No source for $2.7M. The purchase order names "Cobweb and Tangles licenses"; Webloc's inclusion rests on Citizen Lab and press reports
- **FTC PDFs** (2014 data-broker report, Jan 2025 surveillance-pricing summaries, Mobilewalla complaint) blocked scripted fetches and were read through Wayback copies of the same URLs. The live 2014 link may have moved
- **Still secondhand:**
  - E0: vendor IP-to-voter match rates (don't quote); Bombora's "20–30%" device match; Cracked Labs' Xandr File
  - E1: Google's "Renters" option name (third-party guides only); Meta's current "Lived in [country]" option; DOJ Macromark release (blocked; search results agree on Sept 2020 plea, ≥$9.5M)
  - E2: WSJ 2020 claim that ICE used Venntel data to find people later arrested; 404 Media originals in part; Texas AG Allstate release (402; "45 million" quoted by outlets); SafeRent and TransUnion filings; Earnest settlement (mass.gov 403); Consumer Reports Instacart report (403); CIMM/Truthset 13% IP-match accuracy (via PPC Land); DOJ bulk-data rule (law-firm summaries); Duke 2023 PDF (blocked; summaries agree); Gravy breach (via TechCrunch); Ramstein (WIRED 2024); Nakasone letter text (via coverage); ODNI 2022 report (not rechecked); CLEAR utility data (advocacy source only)
  - E3: Berke et al.'s "a third of the top 500 US sites" (Washington Post 2019); FTC Avast and Epic fingerprinting allegations; vendor accuracy claims inside the Georgetown brief; the licence of any county→time-zone map

#### E0 · Re-sorted earlier findings

Pass A–D findings (§9) not yet built, rated against the §11 standard. Built already and not re-judged: see the built lists in `inference-map.md`. Removed by the user in devlog 045 (no reason recorded): A-23, A-24, B-20, M-01. A-24, A-23 and M-01 are E0-11 to E0-13, listed only for the user to decide.

**E0-01 · Your home IP address is matched to voter lists** · ~ · ⚑ politics (from A-27)
- Data: home IP and provider (T1-31, T1-32 `home`) · Groups: I · Inference: campaigns can tie this connection to addresses on voter lists. The page can't see the record
- Source: El Toro, *Case Study – Political Ballot GOTV: IP Targeting* (2021) [1st] https://eltoro.com/wp-content/uploads/2021/08/eltoro_case-study_political_gotv_ip-targeting_B2C-1.pdf: "El Toro identified over 130,000 IP-matched voter homes that met the client's targeting criteria", ads "up to 3 times per day, per voter household – across all devices within the home"; method: "matches mobile advertising IDs (MAIDs) to the physical address through the IP address". The Markup, Keegan, 8 Nov 2022 [1st] https://themarkup.org/privacy/2022/11/08/how-political-campaigns-use-your-phones-location-to-target-you: the campaign supplies a voter file; El Toro matches "the names on the list to the IP addresses of online devices"; the link is "derived by El Toro, using unknown datasets". EFF, Klosowski, 16 Apr 2024 [1st] https://www.eff.org/deeplinks/2024/04/how-political-campaigns-use-your-data-target-you: L2 labels incl. "Voter Fraud Belief"; i360 "220 million voters". FTC 2014 p. 97 [1st]: "Voting Registration and Party Identification", "Congressional District", "Political Leanings"
- Industry claim · Rel.: unproven per household; practice shown. The documented El Toro case targeted "geography and demographics" for a ballot measure: no source shows IP-matched ads chosen by party and voting history. Vendor match rates [2nd], inconsistent: don't quote. 4,000-campaign claim dropped here (first-hand in E1-22)
- Use: campaigns hand voter-file lists to ad firms such as El Toro, which match listed home addresses to household IPs and show ads to every device in those homes. Separately, voter-data firms (L2, i360, TargetSmart, per EFF) sell party, turnout and ideology data on voters
- Frame: "Political campaigns…" · How: high · Needs: have
- Candidate: meaning sentence on T1-32 `home`: "Political campaigns pay ad firms to match home internet connections like this one to addresses on voter lists, so their ads reach chosen voter households on every device in the home." Overlaps E1-22, E2-16

**E0-02 · On a hospital network: brokers sell mental-health lists** · ✓ · ⚑ health (from R-10, A-34, M-04)
- Data: hospital network (T1-32 `hospital`) · Groups: I · Inference: none about the visitor's health; names what's sold and who sells it
- Source: Kim, "Data Brokers and the Sale of Americans' Mental Health Data," Duke Sanford, Feb 2023 [1st] https://techpolicy.sanford.duke.edu/data-brokers-and-the-sale-of-americans-mental-health-data/: 37 contacted, 26 responded, 11 "willing and able to sell"; conditions advertised: "depression, attention disorder, insomnia, anxiety, ADHD, and bipolar disorder"; one broker also listed PTSD, OCD, cancer and stroke, with "names and postal addresses"; $275 for 5,000 "aggregated counts"; one would sell at $2,500 with "no apparent, restrictive data-use limitations post-purchase". The Markup, 8 Jun 2023 [1st] https://themarkup.org/privacy/2023/06/08/from-heavy-purchasers-of-pregnancy-tests-to-the-depression-prone-we-found-650000-ways-advertisers-label-you: Xandr segments "Heavy Purchaser - Pregnancy Test Kits", "Infertility / IVF", "Propensity for" > "Depression"
- Research (purchase attempt) + industry documents · Rel.: products exist; assignment undisclosed. No source ties a hospital network to these lists, so the sentence stands alone
- Use: brokers advertising mental-health condition lists, some with names and addresses, with no use limits
- Frame: "Data brokers have advertised…" (past tense, 2023) · How: medium–high · Needs: have
- Candidate: second sentence on T1-32 `hospital` (completes R-10): "Data brokers have advertised lists of people with depression, anxiety and PTSD, some with names and postal addresses."

**E0-03 · A home connection and an ordinary browser: what scam ads check** · ~ (from B-10)
- Data: home provider (T1-32 `home`) + a normal browser user agent. The operating system only tailors the warning; Windows is **not** the filter · Groups: I, D · Inference: you pass the check scam ads use to decide who sees a fake Microsoft warning
- Source: Malwarebytes, 20 Jul 2022 [1st] https://www.malwarebytes.com/blog/threat-intel/2022/07/google-ads-lead-to-major-malvertising-campaign: cloaking treats as fake any visitor with a "non residential IP address, wrong user-agent string or simply a crawler"; real victims get "fake warnings urging them to call rogue Microsoft agents". Malwarebytes, IP2Scam, 13 Jun 2022 [1st]: lock page "customized based on the browser's user agent", templates for Windows and Mac, Chrome or Firefox; victims reached "via malicious ads" on adult sites. Neither names a country. FBI IC3 *2024 Internet Crime Report* [1st] https://www.ic3.gov/AnnualReport/Reports/2024_IC3Report.pdf: tech-support losses $1,464,755,976; 60+ $982,440,006 (IC3 counts all complaints filed with it, some from outside the US). Microsoft Support [1st] https://support.microsoft.com/en-us/windows/windows-10-support-has-ended-on-october-14-2025-2ca8b313-1946-43d3-b55c-2b95b107f281: Windows 10 PCs "will no longer receive security updates", "at a greater risk for viruses and malware"; ESU to 12 Oct 2027
- Bad-actor use + regulator figures · Rel.: filter logic shown
- Use: scammers buy ads that hide the scam from non-residential connections and unusual browsers, and show real-looking visitors a fake warning tailored to Windows or Mac, urging them to call a fake Microsoft line. Losses reported to IC3: $1.46B in 2024, $982M of it from people 60 and over
- Frame: "This is the kind of detail used to…" · How: medium · Needs: have
- Candidate: on T1-32 `home`: "Scam ads check for a home connection and an ordinary browser, like yours, before showing a fake Microsoft warning. People reported losing $1.46 billion to tech-support scams to the FBI in 2024." Windows 10 variant (T1-06) adds Microsoft's "no longer receive security updates"

**E0-04 · Accessibility settings: brokers keep health and disability categories** · ~ · ⚑ disability (from A-30, A-31)
- Data: T2-E signals · Groups: A · Inference: none beyond T2-E; adds what the industry keeps
- Source: FTC 2014 [1st] https://www.ftc.gov/system/files/documents/reports/data-brokers-call-transparency-accountability-report-federal-trade-commission-may-2014/140527databrokerreport.pdf: p. 69 names AIDS, diabetes and depression as core sensitive categories, and "visually impaired, balding, overweight" as categories some consumers might find sensitive; Appendix B (p. 100) lists "Use of Corrective Lenses or Contacts", "Geriatric Supplies", "Buy Disability Insurance" and interest in "Disabilities"; p. 66: an insurer could use a broker's "Diabetes Interest" category "to classify a consumer as higher risk". The Markup 2023 [1st]: "Hearing loss", "ADHD" (under "Diagnosis for")
- Regulator report · Rel.: categories exist; no source shows brokers reading accessibility settings, so wording must not say they do
- Use: brokers compile and sell health and disability-related categories; the FTC warned an insurer could use a broker's health-interest category to rate someone as higher risk
- How: high · Needs: have
- Candidate: meaning sentence on T2-E: "Data brokers have sold categories like interest in 'Disabilities' and use of corrective lenses, and the FTC has warned that insurers could use brokers' health categories to rate people as higher risk."

**E0-05 · Other home languages: "Foreign Language Household" and "Assimilation Code"** · ✓ · ⚑ ethnicity, immigration (from M-05)
- Data: browser language (T1-11) with T2-C support, languages other than English and Spanish · Groups: L, W (+ I)
- Source: FTC 2014 [1st]: p. 97 "Spanish Speaker", "Foreign Language Household (e.g., Russian, Hindi, Tagalog, Cantonese)", "Language", "Country of Origin"; footnote 51 (p. 38) and p. 98: "Some of the data brokers offer an 'Assimilation Code,' which indicates a consumer's degree of assimilation to the English language." ("Religion (by Surname…)" not usable)
- Regulator report · Rel.: unproven for an individual
- Use: brokers have sold households tagged by home language, country of origin and degree of "assimilation" to English
- Frame: past tense; name only the FTC's examples ("languages like Russian, Hindi, Tagalog or Cantonese") so the page doesn't imply the FTC named the visitor's language · How: high · Needs: have
- Candidate: T2-C for non-Spanish languages: "Data brokers have sold 'Foreign Language Household' labels for languages like Russian, Hindi, Tagalog or Cantonese, and some score how 'assimilated' to English a household is." Overlaps E1-04

**E0-06 · Mouse movements: fraud software estimates your age** · ~ (from A-17; gender stays out)
- Data: mouse movement (B recorder, T1-27) · Groups: T · Inference: fraud software would estimate a "behavioral age"
- Source: Finovate, 6 Oct 2021 [1st] https://finovate.com/biocatch-unveils-age-analysis-capability-to-defend-seniors-against-fraud/: "mouse click duration", "mobile device orientation preferences", "CTRL key to a letter key"; "approximate behavioral age"; mismatch "adjusts the user's risk score". BioCatch release, 5 Oct 2021 [1st] https://www.biocatch.com/press-release/biocatch-launches-age-analysis-a-new-capability-to-protect-elderly-and-vulnerable-consumers: "over 50 global financial institutions", "a major global credit card issuer". SC Media, Barth, 7 Oct 2021 (Wayback snapshot) [1st]: "the likelihood that person is within five years of their stated age" from "roughly 100 data points", incl. "how people click, swipe and touch"; no customer named
- Industry claim · Rel.: unproven (no accuracy published) · **US use not confirmed** (no named US customer): borderline under US-only
- Use: account-opening fraud checks compare behavior with the applicant's declared age; the page has no declared age, and records path, speed and hesitation, not click duration ("how you move and click")
- How: high · Needs: have · Candidate: fourth T1-27 sentence (needs the cap exception)

**E0-07 · Home network on a weekday: brokers' "Work at Home Flag"** · ✓ (from A-13)
- Data: home provider + computer + weekday 9–5 (T1-32, T1-15) · Groups: I, D, T · Inference: uncertain (retired, student, unemployed fit too), but the label is theirs
- Source: FTC 2014 p. 97 [1st]: "Work at Home Flag", "Employed - White Collar Occupation", "Employed - Blue Collar Occupation"
- Regulator report · Rel.: unproven · Use: a data element brokers sell; no documented harm
- How: medium · Candidate: clause on T1-32 `home` in working hours: "Data brokers keep a 'Work at Home Flag' for people like this."

**E0-08 · 650,000 labels (framing for T2-M)** · ~ (from M-04)
- Source: The Markup 2023 [1st]: 651,463 segments in one Xandr file (May 2021); Oracle "more than one-third" (36%); "S71 – Tough Times (BlueKai)" (Experian Mosaic), "Struggling Elders - Small-Town and Rural S…", "Tight Money", "Occupation > Active Military", "Pure Hispanic"; Microsoft removed the file after The Markup asked; Experian: "outdated and no longer available to our clients". (A reader quote about wrong income figures concerns Food Lion data, not this file: dropped.)
- Industry documents · Use: advertisers on Microsoft's exchange could buy targeting by any of these
- Candidate: opening or closing sentence of T2-M, picking the example that matches the visitor (military → "Active Military"; T2-B → "Tough Times"; Spanish → "Pure Hispanic")

**E0-09 · Your company's reading is sold as "intent"** · ✓ (from M-06)
- Data: organization network (T2-G) · Groups: I
- Source: Bombora [1st] https://bombora.com/intent/: co-op of "thousands of media destinations", "consent-driven tag", "25,300+ topics", "three weeks… 12-week historical baseline". Bombora blog [1st]: identity from "IP address that is consented through… the publisher's Co-op" and "behavioral modeling of activity on IP addresses", so the company network is the documented route. FAQ's "20–30%" device match [2nd]
- Industry claim · Use: sold to B2B sales teams · How: medium–high
- Candidate: restore the designed M-06 clause in T2-G. A business harm, not a personal one

**E0-11 · Facebook's "Ethnic Affinity"** · ✓ (A-24, removed by the user in devlog 045)
- Source: ProPublica, Angwin & Parris, 28 Oct 2016, updated 8 Feb 2017 [1st]: assigned "based on pages and posts they have liked or engaged with"; a housing ad excluding African-American, Asian-American and Hispanic affinities approved in 15 minutes
- Wording must say "based on pages people liked", past tense, and not imply the platform read browser language

**E0-12 · Scams aimed at Spanish speakers** · ~ (A-23, removed by the user in devlog 045)
- Source: FTC, *Serving Communities of Color*, Oct 2021, pp. 1–2 [1st]: defendants "pretended to be the government… marketed bogus immigration form preparation services and language courses to Spanish speakers"; others "targeted Spanish speakers with false promises of student loan forgiveness". Majority-Latino communities report "business opportunities" and payment by "cash, crypto currency" at higher shares
- The old line "impersonation scams are the top report from majority-Latino areas" is not in the report: dropped

**E0-13 · Ad auctions send this data out** · ✓ (M-01, removed by the user in devlog 045)
- Source: IAB OpenRTB 2.6 §3.2.18–3.2.19 [1st]: device object (ua, ip, make, model, os, language, carrier, connectiontype, ifa…); geo (lat, lon, region, metro, city, zip, utcoffset)
- A mechanism, not a label or harm; E2 uses it as the route buyers get the data

**Didn't qualify (E0)**
- **E0-10 font probing (B-21):** a tracking mechanism, not a label, buyer or harm; global (Alexa top million), 2013. Background for E3 or the fingerprint paragraph only
- **No signal here:** A-16 (minors, declined), A-18 (uses search history), A-19, A-20 (labels exist, no signal), A-28 religion (surname and place visits only), A-29, A-42, pregnancy, B-09 prepaid, B-16, R-04 (Part Three, devlog 035)
- **No label or use tied to the signal:** A-12 and C-05 night work (base rates only), A-33 late night → insomnia lists (the link would be ours), A-36 new movers (a mismatch means VPN or travel), B-12, B-15, B-25, B-27, C-07 (a chain of our guesses)
- **Base rates or sources for built rules:** A-26, B-04, B-05, B-06, B-11, B-17, R-08, M-07 lead resale (adds little to T2-B)
- **Other:** A-07 (needs ZIP income; carrier IPs give only a state), A-14 (Cornerstone said clients don't use browser choice; dated), A-17 gender part, A-31 (folded into E0-04), B-07 (dated), B-20 (a research figure, removed in 045)

#### E1 · Broker and ad-system labels

Main source: The Markup's copy of Microsoft's Xandr segment file (651,463 rows, dated 21 May 2021) [1st] https://github.com/the-markup/xandr-audience-segments, searched directly; every cited segment ID was looked up by the checker and none is a retired row ("RETIRED - Use Thru 3/2020", 5,408 rows). The file has no country column: US scope comes from segment names. How people land in a segment is unknown unless a regulator or vendor documents it. Already logged, not repeated: A-08, M-03, M-04, M-05 (Lotame), A-20, A-36, R-06, M-06.

**Identity, language and origin ⚑**

**E1-01 · Your browser's language setting is sold as a segment** · ~ · ⚑ origin (proxy)
- Data: first browser language (T1-11), any non-English · Groups: L · Inference: vendors package this exact setting as an audience
- Source: Xandr file [1st]: Oracle (BlueKai) "Device Data > Browser Language > Spanish (BlueKai)" (2430208), Arabic (2430189), Chinese (2430190), Korean (2430202); same branch "Operating System > Windows > Version 5.1 (Windows XP)" (2430233), "Type > Mobile" (2430244). Oracle's rows carry no country. Lotame sells the same product ("Browser Language - Spanish (Lotame)", 1434563) beside separate "Canada" and "International_" copies, so its unprefixed set is likely US
- Industry claim · Rel.: near-observed (the setting is the input) · Strength: Oracle-owned providers are 232,502 rows (35.7%), matching The Markup's 36%
- Use: sold on Microsoft's ad exchange for targeting
- Frame: "Oracle's ad-data arm has sold an audience of people whose browser is set to [Spanish], the setting this page just read." · How: high · Needs: have
- Candidate: sentence on T1-11 for any non-English first language; T2-M label

**E1-02 · FTC example: a US connection plus a Spanish browser gets different credit offers** · ~ · ⚑ ethnicity, immigration, finances
- Data: Spanish first (T1-11) + US IP (T1-31) · Groups: L, I
- Source: FTC staff, *Surveillance Pricing 6(b) Study: Research Summaries*, Jan 2025, p. 8 [1st] https://ftc.gov/system/files/ftc_gov/pdf/p246202_surveillancepricing6bstudy_researchsummaries_redacted.pdf: "a person who visits the website for a financial institution using a U.S. IP address with their language default set as 'Spanish' might be offered different credit cards or money transfer"; such tools "could also collect information such as a consumer's IP address, device type, the browser they used, or language settings". Same page: cart behavior "could hypothetically be used to infer… financial sensitivity", impulse shopping, or interest in "products eligible for food assistance benefits" (behavior, not language)
- Regulator report (staff example, from documents of 8 firms ordered July 2024) · Rel.: unproven for the individual
- Use: surveillance-pricing intermediaries' tools
- Frame: "The FTC's own example: someone visiting a bank's site from a US connection with Spanish as the browser language 'might be offered different credit cards or money transfer.'" · How: high · Needs: have
- Candidate: T2-C (Spanish) and T1-12. Best signal match of the round

**E1-03 · Acculturation tiers in sale listings** · ~ · ⚑⚑ ethnicity, immigration
- Data: Spanish language order; voices, keyboard · Groups: L, W
- Source: Xandr file [1st]: Claritas "Acculturation > Least Acculturated Hispanic and Spanish Dominant Language (Geoscape HA5)" (24848941), with HA4 "Prefer Spanish", HA3 "Bi-Cultural… Bi-Lingual", HA2 "English Language Preferred"; Acxiom "Ethnicity > Preferred Language > Prefer Spanish" (19438132), "Speak Spanish and English" (19431922); Adsmovil "US Hispanics: Spanish dominant" (18692986); AnalyticsIQ "Generation"; Acxiom Personicx Hispanic, 55 live clusters (01 "Enterprising Estates" to 55 "Practical Futures")
- Industry claim · Rel.: unproven; how the tiers are assigned isn't documented anywhere read. **Nothing shows browser language feeds them**
- Use: sold for ad targeting via LiveRamp, Oracle and KBM
- Frame: "Marketers sell Hispanic Americans in tiers, the top one labeled 'Least Acculturated Hispanic and Spanish Dominant Language'. This page can see your browser is set to Spanish; those lists are built from data about you held elsewhere."
- Candidate: replaces the unsupported clause of the built M-05 sentence (see decisions); upgrades M-05's Claritas and Acxiom parts to ✓ for the names

**E1-04 · FTC: "Assimilation Code" and immigrant segments** · ✓ · ⚑⚑ immigration
- Source: FTC 2014 p. 20 nn. 51–53 and Appendix B [1st]: n. 51 "Assimilation Code"; n. 52 "Timeless Traditions" ("immigrants, many of retirement age… who have been in the country for 10 or more years", "speak[ ] some English, but generally prefer[ ] Spanish", "lower than average" incomes), "Traditions & Timecards" ("least acculturated Hispanics"), "Latchkey Leasers" ("bicultural and bilingual"); B-3/B-4 "Foreign Language Household…", "Country of Origin", "Address Coded as Public/Government Housing"; n. 53 offered "at the individual, household, and zip code levels"
- Inference: the FTC documented segments built around immigrants and language preference; whether this visitor is in one is unknown
- Use: marketing lists and data append from the 9 brokers studied
- Frame: "Data brokers studied by the FTC sold an 'Assimilation Code' rating how far someone has adopted English, and segments like 'Timeless Traditions': immigrants who 'generally prefer Spanish'."
- Candidate: T2-D or T2-C; the "Assimilation Code" line fits any non-English first language

**E1-05 · Country-of-origin labels** · ~ · ⚑⚑ immigration
- Data: language region (es-MX, pt-BR…) · Groups: L, D
- Source: Xandr file [1st]: "Adsmovil | US Hispanics | Country of Origin | US Hispanics:  Mexico" (18692988), plus Guatemala, Honduras, Colombia, Peru, Puerto Rico. Zagheni, Weber & Gummadi 2017 [1st] https://people.mpi-sws.org/~gummadi/papers/padr-2017.pdf: Facebook's "Expats (Mexico)", 8.4M US users 18+; the authors infer, "despite the lack of documentation", that it rests on profile "current city", "hometown" and friendship networks (p. 4)
- Rel.: unproven; a language region shows a setting, not origin. Facebook's label uses no browser-language data: cite it only as evidence origin labels exist
- Frame: "Ad vendors sell Hispanic Americans by country of origin ('US Hispanics: Mexico', 'Guatemala', 'Honduras')."
- Candidate: T2-D extra sentence when the region names a country. Case by case (⚑⚑)

**E1-06 · "Android Users – Spanish Speaking"** · ✓ · ⚑ ethnicity
- Data: Android (T1-35) + Spanish first · Groups: D, L
- Source: Xandr file [1st]: Lotame "Android Users - Spanish Speaking (Lotame)" (1434544), "Android Users - Hispanics (Lotame)" (1434540); Mobilewalla "US > Ethno Linguistic > Hispanic" (8059591), "…Asian American", "…African American"; "US > General Demography > Spanish Speaking Consumers" (11776965), "…Low Income" (8059414)
- Use: ad targeting; Mobilewalla was later charged by the FTC (E1-21)
- Frame: "One data vendor sold an audience called 'Android Users – Spanish Speaking'. That's your phone and your language." · How: high
- Candidate: T2-C when Android + Spanish fire; T2-M label

**E1-07 · Language-community segments beyond Spanish** · ✓ · ⚑ ethnicity
- Source: Xandr file [1st]: V12 via Oracle "Communities & Languages > Arabic / Chinese / Hindi / Korean / Polish / Portuguese / Russian / Vietnamese Speakers" (948231–948245; also French, German, Hebrew, Italian, Japanese, Pashto); StartApp US "Demographics > Language > … speakers"; Epsilon "Ethnicity > Middle Eastern", "Southeast Asian", "Far East Asian"
- Frame: "Data vendors sell lists of '[Korean] speakers'." · How: medium–high
- Candidate: extend T2-C beyond Spanish

**E1-08 · Remittance and calling-card segments** · ~ · ⚑ immigration, finances
- Source: Xandr file [1st]: Eyeota/Experian "Prepaid Phone and Calling Card Users - Precision" (6985465); Alliant "Western Union Buyer Propensity" (11198221); "Eyeota - US Acxiom - Financial - Likely Money Transfer Services - Check Cashing Service (Financial)" (19836842) and "…Money Order (Financial)" (19836843), live; TrueData "Xoom Money Transfer"
- Rel.: unproven; none of these labels documents language as an input, so the link to a non-English browser is a stretch (Reveal Mobile's store-visit segment dropped: location the page lacks)
- Candidate: T2-D or T2-C + T2-B only when both fire

**Money and financial vulnerability ⚑**

**E1-09 · Prepaid-plan segments** · ~ · ⚑ finances
- Data: carrier network + low-cost or older Android · Groups: I, D
- Source: Xandr file [1st]: Neustar "Current Wireless Plan-Prepaid" (1232079); "Claritas Tech - Mobile - Prepaid contract to avoid long-term deal" (1637884); Oracle "Plans > Prepaid"; "PushSpring > Custom > Hearts and Science > AT&T Prepaid - LG Older Devices - Cross Device" (18853025): an agency's custom audience showing device age and make combined with prepaid status in at least one product
- Rel.: unproven; the page can't detect prepaid (B-09) or device age (no release-year table)
- Frame: "Ad buyers have built audiences with names like 'AT&T Prepaid – LG Older Devices', pairing a prepaid plan with an older phone."
- Candidate: T2-B phone paths or T1-07

**E1-10 · Device-age segments** · ✓
- Source: Xandr file [1st]: Oracle "Device Age > 3+ Years" (6714737), "4 - 5 Years" (6714738), "More than 5 Years" (6714739); PushSpring "> 2 Years"; "A4: Verizon Customers with a Device Age of 2 years or older"
- Use: carrier upgrade marketing · Needs: release-year table · Candidate: T1-01 once release years exist

**E1-11 · Financial-vulnerability scores, graded** · ~ · ⚑ finances
- Data: T2-B signals · Groups: D, I
- Source: Xandr file [1st]: "Epsilon: Banking & Investing > Underbanked Customers > Highly Likely" (10048869), plus Likely/Unlikely; "TruSignal - Underbanked Consumers - High Propensity" (383766); Eyeota/Acxiom "Underbanked" on a 1–20 scale; "DLX - Finance: Credit Worthiness - Poor" (746144); Cross Pixel "Low Credit Scores"; Claritas P$YCLE "43 - Payday Prospects" (111418), "55 - Getting-By Blues", "58 - Bottom-Line Blues", "53 - Social Insecurity"; "Datastream Group>Payday FlagConsumer has Requested a Payday Loan" (9933611), "Payday>Loan Amoutn Requested>" [sic] ($100.00 to $1000.00+), "Payday>Employment Status>unemployed" (9934162); KBM "Living Paycheck to Paycheck". FTC 2014 p. 20 [1st]: "Underbanked Indicator", "Credit Worthiness"
- Rel.: unproven · Use: FTC 2014 p. 25: clients "can request a list of consumers who are 'Underbanked' or 'Financially Challenged' in order to send them an advertisement for a subprime loan"
- Frame: "Epsilon sells people graded 'Underbanked Customers – Highly Likely'. Claritas has a financial segment named 'Payday Prospects'."
- Candidate: T2-B (scores are sharper than A-08's lifestyle names); T2-M label

**E1-12 · CFPB: "Paycheck to Paycheck" and "Suffering Seniors" lists; a list broker's lists fed fraud** · ✓ · ⚑ finances
- Source: CFPB, proposed rule "Protecting Americans From Harmful Data Broker Practices (Regulation V)," 89 FR 101402, 13 Dec 2024 [1st] https://www.govinfo.gov/content/pkg/FR-2024-12-13/html/2024-28690.htm (**proposal withdrawn by the CFPB, 90 FR, 15 May 2025**; the quoted findings remain the agency's published statements). At 101437: "Data brokers have marketed financial-related lists including those with names such as 'Bad Credit--Card Declines,' 'Paycheck to Paycheck Consumers,' 'Suffering Seniors,' 'Cash Cows--Underbanked File,' and 'Bankruptcy Filers'"; "fraudsters can obtain lists of people with income below a certain threshold"; Macromark "admitted that the lists it provided to clients engaged in fraud resulted in losses to victims of at least $9.5 million" (DOJ release blocked [2nd]). At 101405: "Financially Challenged," "Modest Wages," "Consumer[ ] with Clinical Depression"
- Regulator + DOJ plea · Rel.: the lists existed. Macromark's lists were lists of potential victims for mass-mailing fraud, not the named financial lists: keep the two sentences separate
- Frame: "Data brokers have marketed lists named 'Paycheck to Paycheck Consumers' and 'Bad Credit – Card Declines'. One list broker admitted its lists fed fraud schemes that cost victims at least $9.5 million."
- Candidate: T2-B, alongside or replacing the R-06 Epsilon sentence (see decisions)

**E1-13 · Neighborhood labels for low-income areas** · ✓ · ⚑ finances (ethnicity for "Melting Pot")
- Data: ZIP (T1-31) + ACS income, renter and language share · Groups: I + area data
- Source: Xandr file [1st]: Experian Mosaic Group S "Economic Challenges": "S68 - Small Town Shallow Pockets", "S69 - Urban Survivors", "S70 - Tight Money", "S71 - Tough Times" (older copy; the newer "Thrifty Habits" copy renames them); Mosaic Z4 at ZIP+4 (row labeled "AcquireWeb - Claritas"); Claritas PRIZM Premier (68): "54 Struggling Singles", "63 Low-Rise Living", "42 Multi-Culti Mosaic", "59 New Melting Pot"; Merkle Cameo "Stretched Tenants > Low Income Melting Pot"; Nielsen Spectra "Struggling Urban Cores"
- Rel.: area labels; the page can't know which applies. Claritas's ZIP lookup would send the ZIP out: not allowed
- Frame: "Systems that sort every US neighborhood sell labels like 'Tough Times', 'Struggling Singles' and 'Low Income Melting Pot' for areas with incomes like the one you're connecting from."
- Candidate: T2-B low-income ZIP path

**E1-14 · Google lets lenders, landlords and employers target by "Homeownership Status" and income tier, though it bans full-ZIP targeting for them** · ~ · ⚑ finances
- Source: Google Ads policy FAQ [1st] https://support.google.com/adspolicy/answer/9997418?hl=en: for US/Canada housing, employment and credit ads, postal-code targeting "must be removed and/or replaced"; allowed: "Household Income," "Homeownership Status," "Education," and "Geo - City, County, Country, DMA/TV Region, Local Subdivision, Municipality, National Subdivision, Place of Interest, Province, Region, State, Location by Demographic, Airport, Privacy Safe Radius". Demographic help [1st] https://support.google.com/google-ads/answer/2580383?hl=en: tiers "Top 10%" to "Lower 50%", estimated from activity incl. "third-party websites and apps". "Renters" as an option name: [2nd] (third-party guides only)
- Candidate: extends M-03 on T1-31 when the ZIP's renter share is high

**E1-15 · "Coupon-inclined" and "willingness to pay" labels** · ~
- Source: FTC Jan 2025 summaries [1st]: p. 6 n. 39 "coupon-inclined… perceived customer 'loyalty,'… a 'willingness to pay'"; p. 8 "impulse shopper"; p. 5 "a rushed parent who may be less price-sensitive" (from fast-delivery infant formula); p. 9 a hypothetical in-store kiosk could segment a "first-time car buyer" who "might be less savvy". Xandr: Neustar "Shopping > Coupons Reason > HH Respond Incentive-Sweepstakes" (2062602), "Infogroup - Finances > Bargain Hunters"
- Rel.: these come from purchase and loyalty data, not device, location or clock: weak mapping
- Candidate: extra sentence for T2-L

**E1-16 · Payday applicants flagged "In Military"** · ~ · ⚑ finances
- Data: military network (T1-32) ± tight-budget phone · Groups: I, D
- Source: Xandr file [1st]: "Datastream Group>Payday>Military Flag>In MilitaryPayday In Military" (9909021); "GroundTruth: Custom Audience > Cricket Wireless > Q2 Competitor Subscribers & Military Visitors" (17439735); "Branded Data > Webbula > B2B Premium > Occupation > Active Military (BlueKai)" (3922157). ("Location Visited - Military Places" is non-US: dropped)
- Use: lead resale and targeting. CFPB 89 FR 101405 [1st]: "countries of concern can obtain from data brokers the financial information of active military members, such as income and level of indebtedness"
- Frame: "Payday-loan lead data sold to advertisers carries a flag: 'In Military'."
- Candidate: a first-hand source for T2-N's "predatory lenders" (now ~)

**Device, connection and technology**

**E1-17 · "Technology Laggard" and "Last to Adopt"** · ~
- Source: Xandr file [1st]: Claritas ConneXions (53) "52 The Unconnected", "53 Last to Adopt", "49 Satellite Seniors", "48 Dial-Up Duos"; Claritas "Technology Adoption > Laggards"; AnalyticsIQ "Persona > Technology Laggard" (8475373); I-Behavior "Struggling Rural Minimalists" (800267); Oracle "ISP > Connection Type > Satellite" (2708631). FTC 2014 B-3/B-4: "Internet Connection Type", "Internet Provider", "Operating System"
- Rel.: nothing shows these are assigned from connection type or OS
- Frame: "Data catalogs sell labels like 'Technology Laggard', 'Last to Adopt' and 'Struggling Rural Minimalists' for people they judge slow to adopt technology. Oracle has sold an audience by internet connection type: 'Satellite'."
- Candidate: T1-06 or the satellite branch of T1-32

**E1-18 · Network type is a commercial label** · ✓
- Source: MaxMind GeoIP2 docs [1st] https://dev.maxmind.com/geoip/docs/web-services/responses/: `user_type` "business, cafe, cellular, college, consumer_privacy_network… government, hosting, library, military, residential… traveler"; `user_count`. IPQualityScore docs [1st] https://www.ipqualityscore.com/documentation/proxy-detection-api/response-parameters. Google DV360 [1st] https://support.google.com/displayvideo/answer/3090357?hl=en: include or exclude ISPs "based on the public IP given by the provider". X Ads (Wayback) [1st]: new device or carrier targeting (needs past use; not a page signal)
- Use: fraud screening, geotargeting, ad exclusion
- Frame: "Commercial IP databases label connections by type: 'military', 'college', 'library', 'cafe', 'traveler'. This page reads yours as [library]."
- Candidate: T1-32 organization networks; "traveler" supports T2-I

**E1-19 · A fraud score from your IP, browser and language** · ~
- Data: VPN/relay (T1-33), Tor (T1-22), mismatch (T1-34) · Groups: P, I, L
- Source: IPQualityScore docs [1st]: `fraud_score` "based on the IP, user agent, language, and any other optionally passed variables"; ">= 75 are suspicious"; "We recommend flagging or blocking traffic with Fraud Scores >= 90" (a business may choose another cutoff); flags `proxy`, `vpn`, `tor`. Nothing says VPN or Tor flags raise the score itself
- Use: sign-up, checkout and ad-fraud screening
- Frame: "Fraud-scoring services rate each visitor from 0 to 100 using their IP address, browser and language settings, and flag VPN and Tor connections. One recommends 'flagging or blocking' anyone scoring 90 or more."
- Candidate: T1-33 / T2-F, next to or replacing B-18

**E1-20 · Cell-phone-only households** · ✓ · Xandr [1st]: Infogroup "Cell Phone Only" (9930486); Claritas "Wireless Only…" (216837). No candidate alone (A-07 caveat)

**Surveillance of ad-auction data · politics · health**

**E1-21 · Mobilewalla harvested ad-auction data into segments like "Hispanic churchgoers"** · ~ · ⚑ religion, ethnicity, health
- Source: FTC, *In re Mobilewalla*, complaint, Dec 2024 [1st] https://www.ftc.gov/system/files/ftc_gov/pdf/2023196mobilewallacomplaint.pdf: ¶10 kept bid-request data "even when it did not have a winning bid"; ¶11 "approximately 60% of its consumer data came from RTB exchanges"; ¶33 bid requests (app) included "the consumer's device manufacturer"; ¶28 "target pregnant women, Hispanic churchgoers, and members of the LGBTQ+ community"; ¶36 transferred "the type or brand of device… and IP addresses for government purposes"; ¶35 nurses and union organizers. Order finalized Jan 2025 (Holyoak dissented; Ferguson in part)
- Frame: "A data broker the FTC charged in 2024 got about 60% of its data from ad auctions, the bidding that runs when an ad-supported app or site loads, keeping the data even when it lost. It built audiences of 'Hispanic churchgoers' and passed device type and IP addresses on 'for government purposes'." (This page runs no ads: don't say "your visit would trigger")
- Candidate: follow-on to the M-01 line on T1-31, or a T2-M footer. Same case as E2-17

**E1-22 · Home IP → household → voter-file "persuadable" labels** · ~ · ⚑ politics
- Source: The Markup 2022 [1st] (URL in E0-01): El Toro's site claims its technology "is accurate 95 percent of the time in targeting 'real people in real households'", and its product page claims IP matching "with a 95% confidence level"; used in "more than 4,000 political campaigns"; campaigns start from "state voter files listing the name, address, party affiliation, and often the voting history". Xandr [1st]: "Epsilon: Demographics > Political Affiliation & Voting > Swing Voters > Highly Likely" (10048269); "i360 - Private > Undecided Voter Tiers > Likely Undecided Voters Tier 1"; "ALC Political Precision - Persuadables - Noncomformist [sic] - Republican leaning towards Democrat"
- Rel.: unproven (vendor's claim)
- Frame: "One political ad firm claims it reaches 'real people in real households' through their internet connection with 95% accuracy. Campaigns pair that with voter-file labels like 'Swing Voters – Highly Likely'."
- Candidate: T1-31/T1-32 home connections; see decisions

**E1-23 · Health-condition segments (context for T2-E)** · ~ · ⚑⚑ health, disability
- Source: Xandr [1st]: Epsilon "Vision Conditions > Macular Degeneration" (10048784), "Uses Hearing Aids" (10046992), "Hearing Loss"; HealthRankings "Glaucoma", "Parkinsons Household" (16237345). FTC 2014 B-6: "Use of Corrective Lenses or Contacts". (The Vyvanse list targets prescribers, not patients: dropped)
- Rel.: no source shows brokers use accessibility settings. Context only, never tied to the visitor's settings · Candidate: possible T2-E context; weakest link

**E1-24 · College-student segments** · ✓ · Xandr [1st]: Neustar "Currently Full-Time College Student" (1231133); "College Students (Lotame)" (106013). T2-M label only (T2-H)

**E1-25 · Industry taxonomy slots** · ~ · IAB Audience Taxonomy 1.1 [1st] https://github.com/InteractiveAdvertisingBureau/Taxonomies: "Demographic | Language", "Household Income (USD)" from "Less than $10,000", "Household Data | Renter", "Unemployed / Job Seeker". Shows these are standard categories in the industry's shared taxonomy. No candidate alone

**E1-26 · Ad-blocker users are a sold segment** · ✓ (added by the source check)
- Data: ad blocker (T1-20) · Groups: P
- Source: Xandr file [1st, checker]: "Acxiom US Technology > Ad Blocking > Use Plug-In or Extension > On a computer (Financial)" (19460143), plus "On a smartphone" (19460590), "On a tablet" (19460984), "Block Information in Device Settings (Financial)" (19460667), all live and US; Datonics "Privacy Conscious > Online Privacy" (449484)
- Rel.: method undisclosed · Use: ad targeting
- Frame: "Acxiom sells an audience of people who 'Use Plug-In or Extension' to block ads." · How: high
- Candidate: T1-20, replacing or joining the ~ GWI sentence; T2-M label for T2-F visitors

**Didn't qualify / dropped (E1)**
- E1-20, E1-25: no candidate alone (context)
- Dropped details: Reveal Mobile store-visit segment (E1-08, location the page lacks); "Location Visited - Military Places" (E1-16, non-US); Vyvanse list (E1-23, prescribers); "assigned by geography and name" (E1-03, unsourced)
- Gaps that stand: no broker segment tied to browsing hour; no accessibility-setting signal; Meta's current origin option unconfirmed

#### E2 · Who buys

**How the link works.** Buyers bought records keyed to an ad ID or IP address, with fields that match what this page reads. **Webloc** (Penlink): 2021 records held ad ID, IP address, device model, manufacturer, type and OS, language/locale, carrier (in a separate specification document), apps and ad segments (Citizen Lab) [1st]. **Mobilewalla** (E2-17): kept bid requests holding ad ID, timestamp, app or site, **device manufacturer** and precise location (¶33); transferred locations with ad IDs, device type or brand and IP addresses "for government purposes" (¶36); gave one client trails with IP addresses and city, state and ZIP (¶37). **OpenRTB** (E0-13). Frame: "records built from these same fields are what ICE, police, brokers and campaigns have bought." Never a claim that this visitor is in a dataset. Most buyers used GPS-grade location; the page has IP-level location only.

**Immigration enforcement ⚑⚑**

**E2-01 · ICE bought Webloc: phone tracking by neighborhood, no warrant** · ~
- Data: IP, device model/OS, language, carrier · Groups: I, D, L
- Source: Citizen Lab, "Uncovering Webloc," Report 191, 9 Apr 2026 [1st] https://citizenlab.ca/research/analysis-of-penlinks-ad-based-geolocation-surveillance-tech/: data from SDKs and real-time bidding; up to ~500M devices (Feb 2021 leaked proposal); 3 years of history (2023 document); a 2021 Office of Naval Intelligence document describes its ability to "continuously monitor unique mobile advertising IDs"; Penlink says Webloc now holds location tied to device IDs only (unverified). Contract: Tangles and Webloc licences up to $2.3M ($2,284,750; sole source), Sept 2025–Sept 2026. 404 Media, 8 Jan 2026 [1st, partly paywalled] https://www.404media.co/inside-ices-tool-to-monitor-phones-in-entire-neighborhoods/: monitors a neighborhood, follows devices home or to work; ICE's legal analysis: data "can be queried without a warrant". The Register, 3 Mar 2026 [1st] https://www.theregister.com/2026/03/03/us_lawmakers_ice_data_purchases/ and the letter: 70 lawmakers led by Sen. Wyden and Rep. Espaillat asked DHS IG Cuffari to investigate; "a no-bid contract to a shady data broker that is likely violating federal law"; ICE cancelled a 10 Feb 2026 briefing the day before
- Government use · Rel.: purchase shown; deportation use not documented in what was read
- Use: ICE bought access to a tool that can watch the phones in a chosen neighborhood and follow their owners home or to work; ICE's own legal analysis says the data "can be queried without a warrant". Webloc's records listed device model, IP address and language, fields this page also reads
- How: high · Candidate: replaces the A-25/R-05 sentence in T2-D ("asked for ad-tech data") with the documented purchase

**E2-02 · CBP used ad-auction location data; ICE asked the market for more** · ~
- Source: EFF, 5 Mar 2026 [1st] https://www.eff.org/deeplinks/2026/03/targeted-advertising-gives-your-location-government-just-ask-cbp, on a CBP privacy threshold analysis obtained by 404 Media (2019–2021 pilot): "RTB-sourced location data is recorded when an advertisement is served." DHS PIA-080, Aug 2024 [1st]: "CBP no longer collects commercial telemetry data… though it continues to use the commercial telemetry data retained." The Register, 27 Jan 2026 [1st] https://www.theregister.com/2026/01/27/ice_data_advertising_tech_firms/: ICE RFI, 23 Jan 2026, "Ad Tech compliant and location data services" ("not a solicitation for bids")
- Use: a border agency's own document says it used ad-system location data to track phones; in Jan 2026 ICE formally asked vendors what ad-tech data it can buy
- Candidate: beside M-01: "A US border agency's own records say it tracked people using location data 'recorded when an advertisement is served.'"

**E2-03 · DHS bought location data from Venntel and Babel Street** · ~
- Source: ACLU, 18 Jul 2022 [1st] https://www.aclu.org/news/privacy-technology/new-records-detail-dhs-purchase-and-use-of-vast-quantities-of-cell-phone-location-data: FOIA records released by CBP, ICE, Secret Service, Coast Guard and DHS HQ show DHS bought from both; Venntel claims 15 billion points a day from 250M+ devices; 113,654 points in 3 days from one Southwest area; "[l]egal, policy, and privacy reviews have not always kept pace". WSJ, 7 Feb 2020 [2nd]: ICE $190,000 of Venntel licences (2018); CBP $1.1M (Sept 2019) for three kinds of software incl. Venntel; ICE used it to identify immigrants later arrested (unnamed sources). Secret Service–Babel Street, $1,999,394, Sept 2017–Sept 2018 (Vice) [1st]. Inspector general report: E2-32
- Use: DHS agencies spent millions on app-derived phone locations without warrants · Candidate: supports A-25

**E2-04 · ICE subpoenaed a student protester's IP addresses from Google** · ~ · ⚑⚑ immigration, politics
- Data: IP address and session times · Groups: I, T
- Source: Thomas-Johnson, EFF guest post, 14 Apr 2026 [1st] https://www.eff.org/deeplinks/2026/04/google-broke-its-promise-me-now-ice-has-my-data: ICE's investigative arm (HSI) sent Google an administrative subpoena in spring 2025 demanding his account records, incl. IP addresses and session times; Google complied without notifying him; he went into hiding about three months after the protest and left via Canada; not accused of a crime. The Intercept (16 Sept 2025, 10 Feb 2026) [1st]: Google calls what it produced "basic subscriber information"; his lawyers still don't know the full extent; the subpoena also demanded card and bank numbers. EFF subpoena list, 26 Aug 2026 [1st] https://www.eff.org/deeplinks/2026/08/list-ice-subpoenas-tech-companies: 15 entries (Meta, Google, Reddit, X, PayPal/Venmo, T-Mobile), targets incl. accounts documenting immigration activity, critics, a journalist
- Use: the IP addresses any site logs were demanded by ICE without a judge, to locate a visa holder who went to a protest
- Candidate: T1-31: "Every site you visit logs this IP address. In 2025 ICE used a subpoena, with no judge involved, to demand a student protester's IP addresses from Google, and Google handed over his data without telling him."

**E2-05 · ICE buys broker dossiers (LexisNexis)** · ~
- Source: The Intercept, 2 Apr 2021 [1st] https://theintercept.com/2021/04/02/ice-database-surveillance-lexisnexis/: $16.8M contract (25 Feb 2021); "billions of different records" incl. credit history, licence-plate images, phone-subscriber information; used since 2016 for "locating aliens… amenable to removal". Utility data in CLEAR: advocacy source only [2nd]
- Use: ICE locates people "amenable to removal" through commercial dossiers · Candidate: context only

**Police**

**E2-06 · Police buy ad-ID location tools (Fog Reveal, Webloc)** · ✓
- Source: AP via PBS, 1 Sept 2022 [1st] https://www.pbs.org/newshour/politics/how-an-obscure-cellphone-tracking-tool-provides-police-mass-surveillance-on-a-budget: Fog Reveal, ~40 contracts, nearly two dozen agencies, ~250M devices, from $7,500/yr; used without a warrant in "exigent circumstances". Citizen Lab [1st]: Webloc police customers incl. LAPD, Dallas ($303,963), Baltimore County, Tucson, Durham, Texas DPS ($198,000 initial annual), Queens and Bronx DAs
- Candidate: phones (T1-02/T1-35): "Police departments from Los Angeles to Baltimore have bought tools that follow phones by their advertising ID, often without a warrant."

**E2-07 · Locate X traced a phone from a ban state to an abortion clinic** · ~ · ⚑⚑ health
- Source: EFF, 4 Dec 2024 [1st] https://www.eff.org/deeplinks/2024/12/location-tracking-tools-endanger-abortion-access-lawmakers-must-act-now: Atlas Privacy got Locate X by saying it planned to work with police. 404 Media, 23 Oct 2024 [1st]: more than 700 phones over the clinic; one traced in mid-June from an Alabama residence past a Lowe's, a highway, a gas station and a church to a Florida clinic for about two hours, then back
- Candidate: explanatory only (R-04 stance)

**E2-08 · Geofence warrants are a "search" (Supreme Court, 2026); buying wasn't decided** · ~
- Source: SCOTUSblog [1st] https://www.scotusblog.com/2026/06/court-rules-that-law-enforcements-use-of-geofence-warrant-was-a-search/: *Chatrie v. United States*, 29 Jun 2026, 6–3; purchases not addressed. EFF 2024 [1st]: Google got more than 5,700 geofence demands from states that now have anti-abortion and anti-LGBTQ laws (2018–2020)
- Candidate: context for "can be bought without a warrant"

**E2-09 · Carriers sold customers' locations; fines upheld 2026** · ~
- Data: mobile carrier (T1-32) · Source: The Record, 4 Jun 2026 [1st] https://therecord.media/supreme-court-rules-fcc-fines-telecom-location-data-legal: Supreme Court 8–1 upheld FCC fines of 29 Apr 2024: AT&T $57.3M, Verizon $46.9M, T-Mobile $80.1M, Sprint $12.2M (≈$196M); a contractor's "self-service website" let police locate any US phone without a court order
- Candidate: T1-32 mobile branch: "T-Mobile and Sprint, now one company, were fined $92 million for selling customers' locations without consent; the Supreme Court upheld the fines in 2026." (Or "[AT&T] was fined $57 million" / "[Verizon] nearly $47 million.")

**Intelligence and military**

**E2-10 · NSA and DIA buy Americans' data without warrants** · ~
- Source: Wyden release, 25 Jan 2024 [1st] https://www.wyden.senate.gov/news/press-releases/wyden-releases-documents-confirming-the-nsa-buys-americans-internet-browsing-records-calls-on-intelligence-community-to-stop-buying-us-data-obtained-unlawfully-from-data-brokers-violating-recent-ftc-order; Nakasone letter (Dec 2023) [2nd, via coverage]: "NSA does buy and use commercially available netflow data related to wholly domestic internet communications" and where "one side… is a U.S. Internet Protocol address and the other is located abroad", for "foreign intelligence, cybersecurity, and authorized mission purposes". "Which websites" is Wyden's description. DIA memo, 15 Jan 2021 [2nd, via coverage]: "DIA does not construe the Carpenter decision to require a judicial warrant…"
- Candidate: near the IP: "The NSA has confirmed it buys Americans' internet metadata, records tied to IP addresses that Sen. Wyden says can show which websites people visit, without a warrant."

**E2-11 · A prayer app's locations reached the military** · ✓ · ⚑ religion
- Source: FTC v. X-Mode, Jan 2024 [1st]: complaint's deception count, data sent "to government contractors for national security purposes"; Wyden 13 Feb 2024 [1st]: Near → a defense contractor. Context (A-28)

**E2-12 · CENTCOM: threat reports of troops targeted with commercial location data** · ~
- Data: military network (T1-32) + phone · Source: heise, 29 May 2026 [1st] https://heise.de/-11310474, and Reuters coverage: CENTCOM told Wyden (14 Apr 2026) it had "received multiple threat reports concerning adversary exploitation of commercial location data to target or surveil U.S. personnel in theater." Netzpolitik 2024 [1st]: a free Datastream sample of 3.6B points, ~11M device IDs; Ramstein from WIRED, 19 Nov 2024 [2nd]
- Candidate: T1-32 military / T2-N, replacing R-03's weaker part: "In 2026 the Pentagon's Central Command told Congress it had received 'multiple threat reports' of adversaries using commercial location data to target or surveil US troops."

**E2-13 · Anyone abroad can buy it** · ~
- Source: Duke, Sherman et al. 2023 [2nd, PDF blocked; summaries agree] https://techpolicy.sanford.duke.edu/wp-content/uploads/sites/4/2023/11/Sherman-et-al-2023-Data-Brokers-and-the-Sale-of-Data-on-US-Military-Personnel.pdf: researchers used a .asia domain and sent the data to a server in Singapore; bought servicemember data geofenced to Fort Liberty (Bragg), Fort A.P. Hill and Quantico for $0.12–$0.32 a record, little or no vetting. DOJ bulk-data rule, 8 Jan / 8 Apr 2025 [2nd]: bans brokerage of sensitive data to China, Cuba, Iran, North Korea, Russia, Venezuela. Anomaly Six pitch (Intercept 2022) [1st]: 183 phones that visited both NSA and CIA HQ; not corroborated. Gravy breach: E2-33
- Candidate: C-04 / R-03

**Brokers and campaigns**

**E2-14 · Gravy Analytics / Venntel sold church and medical-event lists** · ✓ · ⚑ health, religion, politics
- Source: FTC, 3 Dec 2024 [1st] https://www.ftc.gov/news-events/news/press-releases/2024/12/ftc-takes-action-against-gravy-analytics-venntel-unlawfully-selling-location-data-tracking-consumers: "more than 17 billion signals from around a billion mobile devices daily"; lists of people at medical-condition events and places of worship; "commercial and government uses". Final order 14 Jan 2025
- Use: the broker behind ICE's and CBP's location data also sold who attends church and medical events · Candidate: connective sentence

**E2-15 · CatholicVote geofenced churches** · ✓ · ⚑ religion, politics
- Source: CNS via Chicago Catholic, 2 Mar 2020 [1st] https://www.chicagocatholic.com/u.s./-/article/2020/03/02/practice-of-tracking-massgoers-for-political-purposes-gains-scrutiny: nearly 200,000 Wisconsin Catholics flagged "active"; ~600,000 got ads across five 2018 Senate races. Explanatory only (A-28)

**E2-16 · Campaigns match home IPs to the voter file (El Toro)** · ✓ · ⚑ politics
- Source: The Markup 2022 [1st], EFF 2024 [1st] (as E0-01, E1-22); political groups paid 37 data brokers at least $23M in 2020 (EFF, citing OpenSecrets). Accuracy: CIMM/Truthset found IP-to-postal links right 13% of the time on average (vendors 4–18%), Nov 2025 [2nd] https://ppc.land/ip-address-targeting-proves-87-inaccurate-for-household-advertising/
- Rel.: vendor claims 95%; independent test ~13% · How: high · Candidate: see decisions

**E2-17 · Mobilewalla: protesters, polling places, race from places of worship** · ~ · ⚑⚑
- Data: bid data (ad ID, timestamp, app/site, device maker, location); IP, device brand and city/state/ZIP in transfers · Source: FTC complaint [1st] (URL in E1-21); Khan/Bedoya/Slaughter statement [1st]: ¶31 geofences around rallies, protests, polling places and state capitols, "often identifying the home addresses"; ¶32 a June 2020 report on George Floyd protesters' race; email: "Hindu temples indicate you are highly likely to be Hindu/Indian, African-American churches indicate you are likely black etc."; ¶36–37 "Grindr iOS", "Jack'd" among app names; ¶50 a client geofenced homes of people in a lawsuit. FTC vote 4–1 (Holyoak dissented; Ferguson in part); 500M+ ad IDs is the press release's figure
- Candidate: framing for M-01: "One broker kept the details from ad auctions it didn't even win, and used them to work out the race of protesters and the homes of people seen at polling places (FTC, 2024)."

**Reproductive health, sexuality ⚑⚑ (explanatory only)**

**E2-18 · Near → Veritas Society: Planned Parenthood visitors targeted** · ~
- Source: Wyden, 13 Feb 2024 [1st] https://www.wyden.senate.gov/news/press-releases/wyden-reveals-phone-data-used-to-target-abortion-misinformation-at-visitors-to-hundreds-of-reproductive-health-clinics: 600 Planned Parenthood locations, 48 states, Near data. FTC Mobilewalla ¶57 [1st]: an unnamed group advertised capturing "the cell phone IDs of women coming and going from Planned Parenthood", ads "seen 14.3 million times". Veritas said it "delivered over 14 million ads to people who visited reproductive healthcare clinics" (EFF, Feb 2024) [1st]

**E2-19 · "Abortion-minded women" (Copley), pregnancy segments, Kochava** · ~
- Source: Massachusetts AG settlement with Copley Advertising, 4 Apr 2017 (WBUR) [1st]; campaigns in 2015 at clinics in NY, OH, PA, VA, MO (the FTC complaint misdates it to 2018). FTC Mobilewalla ¶30 [1st]: pregnancy-center geofences. Kochava: FTC suit Aug 2022; proposed settlement 4 May 2026, narrower "sensitive locations" (omits union offices, LGBTQ+ venues) (Proskauer) [2nd]. Copley now verified (was ✗ under R-04)

**E2-20 · A Catholic group bought dating-app data on priests** · ~
- Source: The Register, 10 Mar 2023 [1st] https://www.theregister.com/2023/03/10/catholic_clergy_surveillance/: data from Grindr, Scruff, Growlr, Jack'd, OkCupid (2018–2021), cross-referenced with church residences, reports for bishops. Separately (FTC Mobilewalla ¶54), location data was used to identify a priest by name and force his resignation (2021). Spend figures unsourced: dropped

**Insurers, landlords, employers, lenders**

**E2-21 · Allstate/Arity paid apps to track phones (Texas suit, 2025)** · ✓
- Source: The Register, 14 Jan 2025 [1st] https://www.theregister.com/2025/01/14/allstate_accused_of_paying_app/: SDK in Life360, GasBuddy, Fuel Rewards, Routely; location, motion sensors, ad ID, device type, OS version; alleged use to raise rates or drop coverage; "over 45 million" Americans (AG figure via outlets) [2nd]; Allstate says it complies "with all laws"
- Candidate: device / ad-ID card

**E2-22 · GM sold driving data for insurer scores** · ✓ · FTC final order, 14 Jan 2026 [1st]: 5-year ban on disclosure to consumer reporting agencies, no fine. Context only (no car data)

**E2-23 · Health insurers' vendors score people from non-medical data** · ✓ · ProPublica, 17 Jul 2018 [1st]: LexisNexis 442 non-medical attributes; no insurer shown pricing with it. Context only

**E2-24 · Tenant scores and housing-ad delivery** · ~ · SafeRent up to $2.275M (final approval 20 Nov 2024); may not score voucher applicants [2nd]; TransUnion $15M (Oct 2023) [2nd]; DOJ v. Meta, 21 Jun 2022, first algorithmic FHA case, $115,054 [2nd]. Context only; weak link to page signals

**E2-25 · Location data used to poach nurses and track union organizers** · ✓
- Source: FTC Mobilewalla ¶35 [1st]: a client could "poach these nurses from these centers to a competitor"; tried to "track where union organizers travel". *Mobley v. Workday* (May 2025): Workday's own filing says 1.1 billion applications were rejected using its tools; conditional certification [2nd]
- Candidate: T1-32 hospital: "A data broker tracked where hospital nurses lived so a client could poach them, and tried to track union organizers (FTC, 2024)."

**E2-26 · A student lender auto-denied by immigration status** · ~ · ⚑ immigration
- Source: Massachusetts AG, 10 Jul 2025 [2nd]: Earnest, $2.5M, a "Knockout Rule" denying applicants by immigration status; Earnest did not admit wrongdoing. FTC v. ITMedia (Jan 2022) [2nd]: 84%+ of loan applications sold to marketers
- Candidate: T2-D context

**Stalkers, scammers, privacy tools, pricing**

**E2-27 · Accused killer of a Minnesota legislator noted 11 people-search sites** · ✓
- Source: FBI affidavit, *US v. Boelter*, D. Minn. 0:25-mj-00376 [1st] https://storage.courtlistener.com/recap/gov.uscourts.mnd.225878/gov.uscourts.mnd.225878.1.1.pdf: ¶32 Rep. Hortman's "home address was written next to her name"; ¶33 notebooks listed "people search engines including" 11 named sites that provide "home addresses, phone numbers, and information about family members". Not proven he used them for Hortman [2nd]
- Candidate: R-07 (home networks): "The man charged with killing a Minnesota legislator in 2025 kept handwritten notes naming 11 people-search sites that sell home addresses."

**E2-28 · $1,000 of ads located a person within 8 metres** · ✓ · UW, 18 Oct 2017 [1st] https://www.washington.edu/news/2017/10/18/for-1000-anyone-can-purchase-online-ads-to-track-your-location-and-app-use/. Candidate: R-07 or privacy tools

**E2-29 · Epsilon sold 30M+ consumers' data to fraud schemes** · ✓
- Source: DOJ release, 27 Jan 2021, via Wayback [1st] https://www.justice.gov/archives/opa/pr/marketing-company-agrees-pay-150-million-facilitating-elder-fraud-schemes: $150M deferred prosecution ($127.5M to victims); data on "more than 30 million consumers", 2008–2017, sweepstakes and astrology schemes; executives convicted May 2024. **R-06 is now verified first-hand**

**E2-30 · Avast's privacy software sold users' browsing** · ✓
- Source: FTC, 27 Jun 2024 [1st] https://www.ftc.gov/news-events/news/press-releases/2024/06/ftc-finalizes-order-avast-banning-it-selling-or-licensing-web-browsing-data-advertising-requiring-it: sold browsing data via Jumpshot to 100+ parties; $16.5M; banned from selling it for ads
- Candidate: T2-F / T1-20: "Even privacy tools have sold their users' browsing: Avast paid $16.5 million after selling browsing data from its privacy software."

**E2-31 · Same groceries, different prices (Instacart, 2025)** · ~ · Consumer Reports/Groundwork [2nd]: 437 shoppers in 4 cities; up to 23% between customers; Groundwork estimated up to $1,200 a year for a family of four; Instacart said tests were "completely randomized" and ended them 22 Dec 2025. NY algorithmic-pricing law upheld 8 Oct 2025 [2nd]. Optional for A-37

**E2-32 · DHS's watchdog: agencies broke privacy rules buying location data** · ✓ (added by the source check; was a secondhand source in E2-03)
- Source: DHS OIG-23-61, 28 Sept 2023 [1st, full text] https://www.oversight.gov/report/DHS/CBP-ICE-and-Secret-Service-Did-Not-Adhere-Privacy-Policies-or-Develop-Sufficient-Policies: CBP, ICE and the Secret Service didn't follow privacy policy; shared accounts and passwords, no supervisory review; one CBP employee used the data to track coworkers; recommended CBP and ICE stop using it until privacy requirements were met (ICE did not concur)
- Candidate: supports E2-01/E2-03 sentences

**E2-33 · Hacked broker files: much location was inferred from IP addresses** · ~ (added by the source check)
- Source: TechCrunch, 13 Jan 2025 [1st], reporting 404 Media's finding [2nd] https://techcrunch.com/2025/01/13/gravy-analytics-data-broker-breach-trove-of-location-data-threatens-privacy-millions/: Gravy breach files held location tied to apps incl. Tinder, Grindr and FlightRadar; much of it was inferred from IP addresses
- A direct IP-location link to the page's own signal · Candidate: T1-31 / M-01 context

**Didn't qualify / dropped (E2)**
- Context only, weak link to page signals: E2-05, E2-22, E2-23, E2-24
- Cut as unsourced: the Navy "billions of daily location signals" quote (E2-01); jurors in court parking lots and "over three years" (E2-07); "up to 99% male" (E2-24); "~3/4 of items" (E2-31); "~$0.01 in bulk" (E2-13); CLCR spend (E2-20); Veritas campaign dates (E2-18); pregnancy apps in the Gravy files (E2-13); bounty hunters (E2-09)

#### E3 · How few share your setup

Question: can the page honestly say "your setup matches about 1 in N" with no visitor database? The page reads all 13 attributes of the US study E3-05 (`index.html`; `cores` defaults to 2 and `touch` to 0 when missing; `deviceMemory` Chromium only). The primary sources that address combining attributes warn against multiplying shares (E3-10).

**Related: invented figures on the page.** `renderFingerprintBars()` in `index.html` hard-codes "Screen dimensions 82%", "Timezone match 73%", "CPU core count 61%", "WebGL renderer 89%", "Combined signal 99%"; canvas, audio and font values are unsourced formulas (✓ check; `data-audit.md` §1)

**E3-01 · Panopticlick (Eckersley 2010)** · ✓ · https://coveryourtracks.eff.org/static/browser-uniqueness.pdf [1st]: 470,161 browsers; 83.6% unique (94.2% with Flash or Java); ≥18.1 bits, "at best only one in 286,777 other browsers will share its fingerprint"; sample "quite biased". Plugins and Flash fonts no longer exist. Context only

**E3-02 · AmIUnique (Laperdrix et al. 2016)** · ~ · Paper (archive.org copy of HAL v2) [1st]: 118,934 fingerprints, 17 attributes; 89.4% unique; 90% of desktop and 81% of mobile. Table III (normalized; bits = × 16.86): user agent 0.570 (9.61), plugins 0.578 (9.74), fonts 0.446 (7.52, via Flash), screen 0.277 (4.67), timezone 0.201 (3.39), cookies 0.042 (0.71); Gómez-Boix reports different AmIUnique values. Slides [1st]: "1 out of 4 smartphones are uniquely recognizable with just the user agent". Volunteers; context only

**E3-03 · "Hiding in the Crowd" (Gómez-Boix et al. 2018)** · ~
- Source: WWW 2018 [1st] https://www.doc.ic.ac.uk/~maffeis/331/docs/EffectivenessOfFingerprinting.pdf: 2,067,942 fingerprints from two pages (weather, political news) of one top-15 French site, Dec 2016–Jun 2017, only visitors who consented to cookies. 33.6% unique: computers 35.7%, mobile 18.5%. Resampled to AmIUnique's size: 56% / 29%. 98% shared one time zone
- Fragility: for desktops, changing content language, plugins, fonts or time zone at random (values from the same OS and browser; only anonymity sets larger than 50) turned "more than 85%" unique
- Frame: "In a study of 2 million browser fingerprints from a major French news site…"

**E3-04 · Andriamilanto et al. 2021: desktop 84%, mobile 42%** · ~
- Source: ACM TWeb 2021 [1st] https://arxiv.org/abs/2006.09511: 4,145,408 fingerprints from 1,989,365 browsers on one top-15 French site; "more than 81.3%" shared by a single browser (time-partitioned; 81.8% full dataset); desktop ~84%, mobile ~42%. Top attributes (bits): canvas 9.23, user agent 8.66, `innerHeight` 8.53, fonts 6.70, WebGL renderer 5.89, voices 4.48; time zone 0.18. Most attributes add under 1 bit once another is known; 49 add nothing. Mobile was 84% Android, 5% iOS

**E3-05 · Berke et al. 2025: the US study on the page's own signals** · ✓
- Source: PoPETs 2025(1) [1st] https://arxiv.org/abs/2410.06954 (CC BY 4.0): 8,400 US adults (Dec 2023); 13 attributes (user agent, languages, time zone, screen, colour depth, platform, touch points, cores, memory, four WebGL values); combined fingerprint 60.2% unique, 12.101 bits; "a larger dataset may yield lower uniqueness". Lower-income users "more at risk"; older users more unique; Hispanic participants 11% of the sample but over 45% of `es-US` users; under-$50k households 35% of the sample but over 60% of device-memory-2.0 users
- **Limits:** Prolific crowdworkers (Windows 50% vs 35% of US traffic); funded by Google Privacy Sandbox; 60% covers all devices, no per-device breakdown; capped by sample size. Dataset research-only: not bundleable without permission
- Frame: see Option C

**E3-06 · Bacis et al. (Google) 2024: correlation** · ~ · WWW 2024 [1st] https://arxiv.org/abs/2403.15607: earlier studies risk "grossly overestimating"; Chow–Liu bound needs pairwise mutual information; language and keyboard layout "have high mutual information". Time zone was not among the 161 Web APIs studied, so the paper gives no evidence on its correlation. Session entropy on nearly all of the Tranco top 10,000 sites is far below or far above 20 bits. Marginal tables can't support a product beyond a couple of weakly linked attributes

**E3-07 · adF 2024/2025: measured through real ads** · ~ · https://arxiv.org/abs/2311.08769 [1st]: 5.40M impressions, Feb 2022–Oct 2023, on a DSP serving 15 countries in Europe, Africa and the Americas (countries per campaign not stated: treat as non-US). Measurable vulnerability (share adF's system measured as unique): desktop 66%, mobile 40%; Safari macOS 5.5%, iOS 3.4%; apps Android 40.7%, iOS 22%. Ground truth (Table III): desktop 85.61%, mobile 49.93%, apps 36.8%. A single figure for all visitors would mislead iPhone Safari users

**E3-08 · By device type** · ~ · Desktop / mobile unique: AmIUnique 90/81; Gómez-Boix 35.7/18.5; Andriamilanto ~84/~42; adF 66/40 measurable (85.6/49.9 ground truth). iPhones are uniform by design (Berke's most common renderer "Apple GPU"). No first-hand US iPhone rate found

**E3-09 · Bundleable frequency data** · ~
- **StatCounter** (gs.statcounter.com) [1st]: US screen resolution by device type, monthly; CC BY-SA 3.0 (attribution, share-alike); by page view, not device; US sample ~1 billion page views (July 2022). US Oct 2026: desktop 1920×1080 28.84%, 800×600 11.35% (unexplained; StatCounter says it filters bots: exclude and renormalize); mobile 414×896 20.25%, 390×844 9.48%
- **Time zone:** Census counts are public domain, but a county→zone map needs a source (timezone-boundary-builder is ODbL). Aggregate by zone family (UTC offset), not IANA name: browsers report OS-chosen names (Berke saw 49 US values)
- Not usable: Steam survey (gamer-biased, global), Berke dataset (research-only), AmIUnique live lookup (sends data out), caniuse (source unclear). No public US frequencies for cores, memory, WebGL, fonts, voices or canvas

**E3-10 · Why multiplying shares overstates rarity** · ~
- Eckersley: entropies add only for independent variables. Sum of Berke's 13 = 33.45 bits vs measured joint 12.101 bits (equivalent to about 4,400 equally common fingerprints, not a per-visitor "1 in N"); Eckersley 55.7 vs 18.1. Unique in a sample of N is not a 1-in-N population share
- Show nothing when the browser lies (randomized canvas, Tor, privacy-browser values) or the time zone is UTC or doesn't match the IP

**E3-11 · Google stopped barring fingerprinting in its ad products (Feb 2025)** · ~
- Source: Google, Schuh, 22 Aug 2019 [1st] https://blog.google/products/chrome/building-a-more-private-web/: "users cannot clear their fingerprint… We think this subverts user choice and is wrong." ICO, 19 Dec 2024 [1st] https://ico.org.uk/about-the-ico/media-centre/news-and-blogs/2024/12/our-response-to-google-s-policy-change-on-fingerprinting/: "from 16 February 2025, it will no longer prohibit them from employing fingerprinting techniques"; "irresponsible". Google's announcement (support.google.com/marketingplatform/answer/15732590, "Updating our platform policies to reflect innovations in the ads ecosystem") doesn't use the word "fingerprinting": the characterization is the ICO's
- Frame: "Since February 2025, Google no longer bars businesses that use its ad products from fingerprinting you. In 2019 Google called it 'wrong', because you can't clear it." · How: high

**E3-12 · Who sells fingerprinting** · ✓ (one quote cut)
- Source: Georgetown Law & Princeton CITP, *Digital Fingerprinting: A Technical Briefing*, Feb 2026 [1st] https://www.law.georgetown.edu/tech-institute/wp-content/uploads/sites/42/2026/02/Tech-Brief-Digital-Fingerprinting-February-11-26.pdf: Fingerprint "claims 99.5% identification accuracy" and persistence through cookie clearing and VPNs (vendor claim); ThreatMetrix (LexisNexis) "Digital Identity Network"; Kount (Equifax); mobile measurement firms' "probabilistic attribution", "fingerprinting by another name"; SEC investigation of AppLovin (Oct 2025, "identifier bridging"); connected TV "built almost entirely on fingerprinting and bridging". Warns of "the dual-use nature of fingerprinting technology using fraud detection to justify data collection that also enables advertising", and asks enforcers whether identifiers "are used to modify prices, offers, or defaults". Credits 83.6% to EFF's Cover Your Tracks (the 2010 Panopticlick paper, the project's earlier name)
- Use: fraud scoring, identity verification, ad attribution, cross-device linking

**E3-13 · How common fingerprinting scripts are** · ✓ · Iqbal, Englehardt & Shafiq, IEEE S&P 2021 [1st] https://arxiv.org/abs/2008.04480: on 10.18% of the top 100K sites, 30.60% of the top 1K (2020 crawl). Frame: "About 3 in 10 of the world's 1,000 most-visited sites run scripts like the one that just read your settings."

**E3-14 · FTC** · ✓ · consumer.ftc.gov [1st]: "device fingerprinting — a technique that uses your browser's unique configurations and settings to track your activity." Avast and Epic allegations [2nd]

**Cut (E3):** the Georgetown "same tools… changing prices based on who you are" quote (✗, not in the brief)

**Methods, as assessed by the source check.** None sends visitor data out.
- **A · screen share × time-zone share: not honest as written.** Multiplying in P(device type) inflates N about ×2 for a "phone/computer" claim; independence of screen and zone has no source; IANA names make some cities look falsely rare; page-view and population weights mix; "most browsers like yours are one of a kind" is false for phones; screen values need normalizing (rotation, scaling, iPadOS)
- **B · "no more than 1 in N" from the rarest part: defensible with fixes.** Use P(screen | device type); state that shares are by page view (StatCounter) and population (Census), so it's a conservative estimate, not a strict bound; normalize screen dimensions; cap N at 1 / (smallest top-k share); skip when the value can't be matched; show only when N ≥ 10
- **C · fixed measured rates: honest with wording fixes.** Say "in the study"; give each figure's population (US all devices; France one site; ads outside the US)

**Corrected wording options**
- **A** (not recommended): "Just two of the settings this page read, your screen size and your time zone, are shared by roughly 1 in [N] US [phone / computer] browsers." Computers: "…most browsers like yours are one of a kind, in studies." Phones: "Add the other settings it read and many phones like yours (about 4 in 10 in one large study) can be singled out." Method: P(screen | device type) × P(zone family)
- **B:** "No more than 1 in [N] US [phone / computer] browsers have your screen size [and time zone], and that's one of [40+] settings this page read." Method: N = 1 / min(P(screen | device type), P(zone family)), rounded down, capped, skipped if unmatched. Methods note: "Shares are by page view (StatCounter) and population (Census)."
- **C:** "In a 2023 study of 8,400 Americans on all kinds of devices, 6 in 10 browsers were unlike any other in the study, using 13 settings. This page read all 13 from yours. In France, researchers reading about 200 settings could single out 84% of computers and 42% of phones among 2 million browsers." iPhone: "iPhones are among the hardest phones to single out: in one study of ads outside the US, only about 3 in 100 iPhone Safari users could be singled out. What sets you apart is [non-default setting, if any] and your internet connection."
- Any option pairs with the E3-11 line

#### Candidates for review

Ranked by "how did it know" plus how alarming the documented use is. Visitors are from `tests/personas.json`. "→ decision" = also on the list below.

1. **US IP + Spanish browser → different credit cards or money transfer (FTC staff example).** New sentence on T2-C / T1-12. Signals: T1-11 (Spanish first) + T1-31. Visitors: v03, v04, v19. E1-02 · ~ (page cite fixed)
2. **ICE's Webloc purchase: warrantless phone tracking by neighborhood; records listed device model, IP and language.** Replaces the R-05/A-25 sentence in T2-D. Signals: T1-12 + T1-01. Visitors: v03, v21. E2-01 (+ E2-32) · ~ → decision (⚑ immigration)
3. **ICE subpoenaed a protester's IP addresses from Google, no judge.** New sentence on T1-31 (all US visitors with a location). Signals: IP. Visitors: all US, strongest v10 (university). E2-04 · ~ → decision (⚑)
4. **CFPB list names ("Paycheck to Paycheck Consumers", "Bad Credit – Card Declines") + Macromark's $9.5M fraud.** T2-B, replacing or joining R-06. Signals: T2-B paths. Visitors: v03, v11, v18. E1-12 · ✓ → decision
5. **Mobilewalla: kept ad-auction data it lost; protesters' race from places of worship; "Hispanic churchgoers"; IPs passed on "for government purposes".** Follows the M-01 line on T1-31 (all US visitors). E2-17, E1-21 · ~
6. **Oracle and Lotame sell "Browser Language > [Spanish]" as a segment.** New sentence on T1-11 for any non-English first language; T2-M label. Visitors: v03, v04, v19, v20, v21, v29. E1-01 · ~
7. **Scam ads check for a home connection and an ordinary browser; $1.46B reported to the FBI in 2024.** New sentence on T1-32 `home`; Windows 10 variant on T1-06. Visitors: v01, v02, v04, v06, v18, v19, v20, v27, v28; Windows 10 variant v04, v09. E0-03 · ~
8. **The man charged with killing a Minnesota legislator noted 11 people-search sites that sell home addresses.** Second R-07 sentence on T1-31 home connections. Visitors: as #7. E2-27 · ✓
9. **Brokers have advertised lists of people with depression, anxiety and PTSD, some with names and addresses.** Second sentence on T1-32 `hospital` (completes R-10). Visitor: v09. E0-02 · ✓ → decision (⚑ health)
10. **CENTCOM: "multiple threat reports" of adversaries using commercial location data against US troops.** T1-32 military / T2-N, replacing R-03's weaker part. Visitor: v12. E2-12 · ~
11. **Payday-loan lead data carries an "In Military" flag.** First-hand source for T2-N's "predatory lenders". Visitor: v12. E1-16 · ~
12. **"Android Users – Spanish Speaking" (Lotame).** New T2-C/T2-M sentence when Android + Spanish fire. Visitor: v03 (T2-D path; T2-C needs W support). E1-06 · ✓ → decision (⚑)
13. **Graded vulnerability scores: "Underbanked Customers – Highly Likely", "Payday Prospects".** T2-B or T2-M label. Visitors: v03, v11, v18. E1-11 · ~
14. **"Foreign Language Household", "Assimilation Code" and "[Korean] speakers" lists.** Extends T2-C beyond Spanish. Visitors: v20, v29 (T2-C); v21 via T2-D. E0-05, E1-04, E1-07 · ✓ → decision (⚑)
15. **T-Mobile and Sprint fined $92M for selling locations; upheld 2026.** New sentence on T1-32 mobile branch (per-carrier figure). Visitor: v03. E2-09 · ~
16. **Acxiom sells an audience of people who "Use Plug-In or Extension" to block ads.** T1-20, replacing or joining the ~ GWI sentence; T2-M label. Visitors: v06, v25. E1-26 · ✓
17. **Avast's privacy software sold its users' browsing ($16.5M).** T2-F / T1-20. Visitors: v05, v06, v24, v25. E2-30 · ✓
18. **Fraud scores from IP, browser and language; "flagging or blocking" at 90+.** T1-33 / T2-F, next to or replacing B-18. Visitors: v05, v24, v25, v26. E1-19 · ~
19. **"How few share your setup" line plus Google's 2025 fingerprinting policy.** New; replaces `renderFingerprintBars()`. Signals: screen, device type, time zone (B) or none (C). Visitors: all; iPhone branch v14, v19, v25; skipped for v05, v06 (randomized), v24 (VPN), v26. E3-05, E3-04, E3-07, E3-11 · ✓/~ → decision
20. **Brokers have sold "Disabilities" interest and corrective-lens categories; FTC warned insurers could use health categories.** Meaning sentence on T2-E. Visitors: v15, v27. E0-04 · ~ → decision (⚑ disability)

#### Needs the user's decision

- **Politics: home IP matched to voter lists** (E0-01, E1-22, E2-16; ⚑). Not ranked pending this. Corrected options: "Political campaigns pay ad firms to match home internet connections like this one to addresses on voter lists, so their ads reach chosen voter households on every device in the home." or "One political ad firm claims it reaches 'real people in real households' through their internet connection with 95% accuracy. Campaigns pair that with voter-file labels like 'Swing Voters – Highly Likely'." No source shows IP-matched ads chosen by party or voting history. Decide whether to state the independent 13% accuracy finding (secondhand) as a fact ("used anyway"), given the "don't soften" rule. Would reach home visitors v01, v02, v04, v06, v18, v19, v20, v27, v28
- **Items removed in devlog 045 that meet the new standard:** A-24 Facebook "Ethnic Affinity" (E0-11 ✓; must say "based on pages people liked", past tense); A-23 scams aimed at Spanish speakers (E0-12 ~; now sourced to the FTC 2021 report; the "top report" line is dropped); M-01 ad-auction context (E0-13 ✓; a mechanism, used by E2 as the route). Restore any, or leave removed
- **The live M-05 sentence is unsupported.** The engine (T2-C, Spanish) says "Your language settings are the kind of signal those labels are built on." The E1 check found nothing showing Claritas, Acxiom or Adsmovil acculturation, generation or origin labels use browser language; only the Oracle and Lotame "Browser Language" segments are built on the setting (E1-01). Options: E1-03's corrected frame ("…This page can see your browser is set to Spanish; those lists are built from data about you held elsewhere"), the E1-01 Oracle sentence, or both
- **Invented percentages in `renderFingerprintBars()`** (82/73/61/89/99, plus unsourced canvas, audio and font formulas) conflict with an honest uniqueness feature. Remove, or replace with the chosen uniqueness line
- **Which uniqueness method: B and/or C.** A is not honest as written. B needs bundled StatCounter tables (CC BY-SA 3.0: attribution and share-alike) and a county→time-zone map whose source and licence are unverified (likely ODbL), plus the stated fixes. C needs nothing bundled; its figures are US all-devices (Prolific, Google-funded), France one site, and ads outside the US. Possible pairing: B when N ≥ 10, else C; iPhone branch from C
- **T2-B: Epsilon sentence vs. CFPB lists.** The E2 check read the DOJ Epsilon release first-hand (via Wayback, E2-29 ✓), so R-06 is no longer unverified. The CFPB alternative (E1-12 ✓) names the lists directly, but the CFPB **withdrew the proposed rule on 15 May 2025**; the quoted findings remain its published statements. Choose one, or both within the sentence cap
- **Sensitive (⚑) items and their framing.** Each is worded as the danger and the organization behind it, never a trait of the visitor:
  - Immigration: E1-02, E1-03, E1-04, E1-05 (country of origin, case by case), E1-08, E2-01 to E2-05, E2-26, E2-32
  - Health and disability: E0-02, E0-04, E1-23 (context only; weakest), E2-07, E2-18, E2-19 (explanatory only, R-04 stance)
  - Religion and sexuality: E1-21 ("Hispanic churchgoers"), E2-14, E2-15, E2-20 (explanatory only; A-28, A-29 stances)
  - Ethnicity: E1-06, E1-07, E1-13 ("Low Income Melting Pot", "Multi-Culti Mosaic")
  - Also borderline on US-only: E0-06 (BioCatch age estimate from mouse movement; no US customer named)
