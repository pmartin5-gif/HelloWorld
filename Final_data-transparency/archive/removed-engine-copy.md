# Copy removed from the inference engine

Removed in devlog 064 (2026-12-06), after the user's round 1 hand edits (`tests/hand-edits-round1.md`), and devlog 066 after round 2 (`tests/hand-edits-round2.md`, at the end of this file). Kept here in case any of it comes back. Each entry gives the rule, the text as it was in `index.html` (`${…}` = filled in per visitor), and the source note from the code. Source IDs (A-, B-, E-, M-, R-) are in `research-plan.md` and `inference-map.md`.

## Location (T1-31)

- **Any site can pin you down** (said once per profile): "Any site or link you open can pin down roughly where you are from your IP address, and never has to ask." Non-home connections: "Any site you visit can pin down roughly where you are from your IP address, and never has to ask."
- **Paid location services** (home connections): "Paid location services can often place you within a few miles of where you live, which is why domestic-violence advocates tell people at risk to use a VPN." (R-07)
- **People-search sites** (home connections): "The man charged with killing a Minnesota legislator in 2025 kept handwritten notes naming 11 people-search sites that sell home addresses." (E2-27: FBI affidavit, US v. Boelter)
- **ICE subpoena** (US): "Sites log addresses like this one. In 2025 ICE used a subpoena, with no judge involved, to demand a student protester’s IP addresses from Google, and Google handed over his account data without telling him." (E2-04: EFF 2026; The Intercept)
- **Mobilewalla** (US): "One data broker charged by the FTC in 2024 kept the details from ad auctions it didn’t even win, used them to work out protesters’ race from the churches and temples their phones visited, and passed IP addresses on “for government purposes.”" (E2-17, E1-21: FTC v. Mobilewalla)
- **Google Ads income tier** (area income known): "By Census figures, your area falls in what Google Ads calls the ${tier} household-income tier, and advertisers pay extra to reach people there." Tiers: top 10%, 11–20%, 21–30%, 31–40%, 41–50%, lower 50%, by the share of US households in lower-income ZIPs. (M-03)
- **Staples pricing** (area below the US median): "Online stores have charged people different prices based on where they connect from: when the Wall Street Journal tested Staples’ site, shoppers in lower-income areas like yours were less likely to see discounts." (A-04: WSJ via WTOP)
- **Full area sentence** (in T2-A and T2-B): "In ZIP code ${zip}, the median household income is ${income} a year, the median rent is ${rent} a month, and ${own}% of homes are lived in by their owners." (ACS B19013, B25064, B25003). Replaced by the income alone.

## Home internet provider (T1-32)

- **Reflection, old wording:** "Your internet service is ${name}, a home internet provider."
- **Name on the bill:** "${name} can tie everything sent from this connection to the name on the bill."
- **FCC fines** (still used for mobile carriers without a per-carrier fine): "Carriers have sold where their customers are: in 2024 the FCC fined the major US wireless carriers nearly $200 million for it, and the Supreme Court upheld the fines in 2026." (FCC forfeiture orders, Apr 2024; E2-09)
- **Slower internet** (AT&T, Verizon, EarthLink, CenturyLink in a below-median ZIP): "${name} has been caught charging the same price for much slower internet in lower-income neighborhoods: in 92% of the cities where its speeds varied, poorer areas got the worse deal." (B-01: The Markup 2022)
- **Voter matching** (US): "Political campaigns pay ad firms to match home internet connections like yours to addresses on voter lists, so their ads follow chosen households onto every device in the home." (E0-01, E1-22, E2-16: El Toro; The Markup 2022)
- **Scam ads** (US): "Scam ads check for exactly this, a home connection and an ordinary browser, before showing a fake Microsoft warning. People reported losing $1.46 billion to tech-support scams to the FBI in 2024." (E0-03: Malwarebytes 2022; FBI IC3 2024)

## Other provider types (T1-32)

- **Hospital, old wording:** "You’re connected through ${name}’s network, a hospital or health system, so you’re most likely a patient, a visitor or a member of staff."
- **Public Wi-Fi, removed clause:** "…, so you’re most likely away from home."

## Clock vs. connection (T1-34)

- **Old reflection:** "Your clock is set to ${zone}, but your connection is in ${connection zone}. Most devices set their clock automatically, so this usually means you’re connected through a VPN or your clock was set by hand. Less often, you’ve just traveled."
- **Fraud checks:** "Fraud-detection systems flag exactly this kind of mismatch as a sign someone is hiding their location, so anything you buy right now is more likely to be held up for extra checks." (B-18)

## Device

- **Mac chip, old wording (T1-04):** "Your Mac runs on an Apple ${chip} chip, from the higher-priced tiers of Apple’s lineup."
- **Orbitz (T1-04, T1-36):** "Orbitz found that Mac users like you spend up to 30% more on hotels, and showed them pricier rooms first." (A-03: company figures via ABC News 2012)
- **Phone model price (T1-01):** "Any site you visit can read your model number, which gives away roughly what you paid for your ${phone} and how old it is."
- **Lending study, Android (T1-01, T1-35):** "Lenders read your phone too: in a German lending study, Android users defaulted on payments about 1.7 times as often as iPhone users (1.79% vs. 1.07%)." (A-02: Berg, Burg, Gombović & Puri, RFS 2020)
- **Lending study, iPhone (T1-02):** "Lenders read your phone too: in a German lending study, the gap in repayment between iPhone and Android users was as large as the gap between an average credit score and a top-fifth one." (A-02)
- **iPhone advertiser premium (T1-02):** "Advertisers pay a premium to reach iPhone users like you." (with "also" after the premium-iPhone sentence)
- **Windows 10 (T1-06, whole rule):** "Your computer runs Windows 10, which stopped receiving free security updates on October 14, 2025. About 1 in 7 US Windows computers still runs it. Every site can see you’re still on Windows 10, and Microsoft warns that PCs like yours are “at a greater risk for viruses and malware.”" Older than 10: "Your computer runs a version of Windows older than 10, which no longer receives security updates. Every site can see which version of Windows you run, and a computer without security updates is an easy target for malware." (E0-03: Microsoft Support)
- **Low battery (T1-37, whole rule):** "Your battery is at ${level}% and not charging. Chrome-based browsers let any site read your battery level without asking. Uber’s head of economic research said a dying battery is one of the strongest signs someone will pay surge prices." (A-40, added without a checked source, devlog 034)
- **Android, old wording (T1-35):** "You’re on an Android ${phone}." and (T1-07) "Your ${phone} has ${ram} GB of memory, which is typical of lower-cost models." Now one sentence when both fire.

## Software

- **Creative Cloud fonts, old wording (T1-17):** "Your computer has ${fonts}, fonts that come with Adobe’s Creative Cloud apps, a paid subscription."
- **Voices, removed clause (T1-13):** "…, which usually come from language packs added by the owner."
- **Keyboard, removed clause (T1-30):** "…, which usually reflects the language you type in every day."

## Language (T1-11, T2-C)

- **Language use (T1-11):** "Every site sees your language settings and uses them to decide which language, and which ads, to show you." (short form: "Sites use your language settings…")
- **Oracle (T1-11; Spanish, Arabic, Chinese, Korean):** "Oracle’s ad-data arm has sold an audience of people whose browser is set to ${language}, the exact setting this page just read." (E1-01)
- **FTC bank example (Spanish, US):** "The FTC’s own example of surveillance pricing: someone visiting a bank’s site from a US connection with Spanish as the browser language “might be offered different credit cards or money transfer.”" (E1-02)
- **Scammers (Spanish):** "Scammers posing as the government have sold Spanish speakers fake immigration services and false promises of student-loan forgiveness, according to the FTC." (A-23)
- **Hispanic tiers (T2-C, Spanish):** "Marketers sell Hispanic Americans in tiers, down to one labeled “Least Acculturated Hispanic and Spanish Dominant Language”, and by generation in the US and by country of origin." (M-05: E1-03 Claritas, E1-05 Adsmovil)
- **Facebook ethnic affinity (T2-C, Spanish and Asian languages):** "Facebook sorted users into “Ethnic Affinity” groups based on pages they liked, and a housing ad excluding Hispanic, African-American and Asian-American users was approved in 15 minutes." (A-24: ProPublica 2016; E0-11)
- **Old conclusion wording (T2-C):** "You most likely speak ${language} at home. So do ${n}% of people in your ZIP code, against ${m}% nationally." Kept when there is no ZIP figure.

## Travel (T2-D, T2-I)

- **Webloc (T2-D):** "ICE has bought access to Webloc, a tool that can watch the phones in a chosen neighborhood and follow their owners home or to work. ICE’s own legal analysis says its data “can be queried without a warrant”. Webloc’s records listed device model, IP address and language: details this page just read." (E2-01: Citizen Lab 2026; 404 Media)
- **Old T2-D wording:** "Your ${phone}’s model number marks it as an international version, not one sold by US carriers." (now merged with the language region; "most likely bought or set up outside the US" is kept when T2-I doesn't fire)
- **Old T2-I wording:** "You’re most likely visiting from ${country}, or using a VPN this page couldn’t identify."
- **Hotel pricing (T2-I):** "Hotel and travel sites have been found to change prices depending on where you connect from." (A-37)

## Income (T2-A, T2-B)

- **Old T2-A wording:** "Your equipment and software are consistent with a higher-income household." / "Your device is consistent with a higher-income household, and so is the area you’re connecting from."
- **Old T2-B wording, with a low-income ZIP:** "Taken together, your ${phone} and the area you’re connecting from suggest you’re managing costs carefully." (kept without a low-income ZIP)
- **Epsilon (T2-B):** "One broker, Epsilon, sold data on more than 30 million consumers to fraud schemes and paid $150 million to settle Justice Department charges." (R-06: DOJ 2021)

## Referrer (T1-29, whole rule)

- "You arrived from a Google search." / "You arrived from ${site}." "The site you came from passed that along automatically, stitching this visit to what you were doing a moment ago."
- Reddit, TikTok, Instagram: "${site} skews young: ${n}% of US adults under 30 use it, vs. ${m}% of those over 65." (B-26: Pew 2026)

## Privacy

- **GPC and Do Not Track (T1-23, whole rule):** "You’ve asked websites not to track you (Do Not Track). Most sites ignore Do Not Track, and because so few browsers send it, it actually makes yours easier to single out." (B-22) "Your browser sends Global Privacy Control, an opt-out signal." California: "In California, sites are legally required to treat Global Privacy Control as an opt-out of selling or sharing your data. Sephora paid $1.2 million in 2022 for ignoring it." (California AG 2022) Other GPC states: "In ${state}, sites covered by the state’s privacy law are legally required to treat Global Privacy Control as an opt-out of selling your data and of targeted advertising." Elsewhere: "Your browser sends Global Privacy Control, an opt-out signal recognized under California law and in several other states." The signals still count toward T2-F.
- **Fingerprint for everyone (T1-21):** the fingerprint paragraph now shows only to visitors with privacy tools. Removed meanings: "That fingerprint follows you from site to site, even after you clear your cookies and browsing history. Since February 2025, Google no longer bars advertisers using its ad products from fingerprinting you. The UK’s privacy regulator called the change “irresponsible.”" (E3-11: Google policy, Feb 2025; ICO)
- **Ad blocker (T1-20):** "It did not stop ${the canvas fingerprint or the audio result}, because fingerprinting runs inside the page instead of loading anything from a tracker’s servers." "Blocking ads puts you on a list of its own: Acxiom sells an audience of people who “Use Plug-In or Extension” to block ads." (E1-26: Xandr file) Replaced by "Data brokers can learn about you just because you use an ad blocker."
- **Relay, old wording (T1-33):** "Your connection comes from ${org}, not a home or mobile provider. You’re most likely using a privacy relay such as Apple’s iCloud Private Relay, which hides your exact location but keeps your rough region." (kept when T2-F doesn't fire)
- **Fraud scoring (T1-33):** "Fraud-scoring services rate every visitor from 0 to 100 using their IP address, browser and language, and flag VPN connections. One recommends “flagging or blocking” anyone who scores 90 or more." (E1-19: IPQualityScore docs)
- **Old T2-F wording:** "You’re actively hiding from trackers, and it’s partly working. This page can still see ${what}." "Even privacy tools have sold their users out: Avast paid $16.5 million after selling browsing data from its own privacy software." (E2-30: FTC 2024)

## Price and ad-profile summaries (whole conclusions)

- **T2-L:** "Sites that adjust prices would weigh these together: ${your Mac / your phone / the mismatch between your clock and connection / your area, where online stores have offered fewer discounts}." "Some shopping sites have shown phone users different products." (A-37, B-18, A-04)
- **T2-M:** "Here’s roughly how an ad system would file you: ${labels}. Brokers’ versions of labels like these are often wrong (in one test, their income guesses were right only 30–46% of the time), and they’re sold and used anyway." Labels: "iPhone user" (M-02), "on ${org}’s network" (A-09), "Google Ads income tier: ${tier}" (M-03), "Spanish speaker: Hispanic audience segments" (M-05), "blocks trackers: harder to reach".

## Round 2 removals (devlog 066)

- **Live attention (T1-27, whole rule; was `inferLive`, shown live under the profile):** "You copied: “${text}”." "You’ve left this tab ${n} times, for ${duration} in total." "You’ve spent longest on “${section}” (${duration})." Meanings: "Pages can see exactly what you select and copy." "Pricing firms studied by the FTC say they use behavior on a page, down to mouse movements, to tailor prices. Hundreds of popular sites record this same kind of activity with session-replay tools, and some recordings have captured passwords." (A-06: FTC study; B-14: Princeton CITP 2017) With 50+ mouse moves: "Researchers have screened for Parkinson’s disease from mouse movements like the ones this page recorded." (A-32) Recorder `B` still collects all of this; the user plans to reflect it back in a different format.
- **Tab history (T1-28, whole rule):** "This tab had ${n} pages in its history before you arrived." (50+: "at least 49 pages") "Any page can read how many pages are in a tab’s history, though not the pages themselves." (short form: "This page can’t see what those earlier pages were.")
- **Automated browser (T1-19, whole rule):** "This page is being read by automated software, not directly by a person."
- **Late night (T1-16):** "In one retailer’s survey, 39% of Americans admitted to impulse buys when shopping online late at night. Lenders watch the clock too: in German online-shopping data, orders placed between midnight and 6 AM defaulted about twice as often as average." (A-41: CouponFollow 2026; A-02: German data) Greeting "Having trouble sleeping?" is now "Trouble sleeping?".
- **Android + Spanish (T1-11):** "One data vendor sold an audience called “Android Users – Spanish Speaking”: your phone and your language." (E1-06)
- **Other languages (T2-C):** "Data brokers have sold “Foreign Language Household” labels for languages like Russian, Hindi, Tagalog or Cantonese, and some rate how “assimilated” to English a household is." (E0-05, E1-04: FTC 2014) "Data vendors have sold lists of “${language} Speakers”." (E1-07: V12 via Oracle)
- **Low vision (T2-E):** "Your settings indicate you likely have low vision." (the typeface sentence says it)
- **Supreme Court clause (carrier fines):** "…, and the Supreme Court upheld the fine(s) in 2026." (E2-09)
- **Travelers (T2-I):** "Hope you have a safe trip." (now "Welcome to the US. We hope you enjoy it here.")
- **Tight budget (T2-B):** "…suggest you’re managing costs carefully." (now "struggling financially")
- **Graphics card (T1-03):** "Sites read your graphics hardware without asking." for cards that aren't high-end.
- **School networks (T2-J):** "Together, these suggest you work in education."

## Final round removals (devlog 069)

- **Graphics card with the income conclusion (T1-03 + T2-A):** "Sites read your graphics hardware without asking." (kept with T2-J)
- **Ad blocker (T1-20):** "Data brokers can learn about you just because you use an ad blocker." (now "Using privacy tools sends its own kind of signal.") "About a third of Americans use one" is now "use an ad blocker".

## Live testing fixes (devlog 103)

- **Audio randomized (T1-21):** "Its audio fingerprint also changed between two reads." (the audio comparison is disabled)

## Campus networks (devlog 114)

- **Living on campus (T2-H):** "Being on campus at this hour suggests you live there, which usually means you’re a student." (fired 12:00–4:59 AM; now "Being on campus at this hour suggests you’re more likely a student.", weekdays 10 PM–8 AM and weekends)
