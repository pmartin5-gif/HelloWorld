# hand-edits-round2

# Hand edits, round 2

Fourteen test visitors, chosen to cover every rule and network type that round 1 didn’t. The engine already includes the round 1 changes (devlog 064). Generated from the engine in `index.html` on 2026-12-06.

**How to use this file:** for each visitor, rewrite the text under **Your version** however you like: reorder, cut, merge, rewrite or add. Leave **Generated (reference)** untouched; Claude compares the two to find your changes. The **Notes** space is optional, for anything about your intent.

Each reference paragraph starts with the rules that produced it, e.g. `[T1-31, T1-32]`. Rule definitions are in `inference-map.md`.

---

## v15 · Teacher: Windows 11 laptop on a school district network, weekday 1 PM, increased contrast and Atkinson Hyperlegible

- **Rules fired:** T1-31, T1-32, T1-15, T1-24, T1-25
- **Conclusions:** T2-E, T2-J

### Generated (reference)

> `[T1-15, T1-32, T2-J]` Your local time is 1:15 PM. It’s Thursday. You’re connected through Los Angeles Unified School District’s network, a school district, so you’re most likely a student or a member of school staff. Together, these suggest you work in education.
> 
> 
> `[T1-31]` Your IP address places you in or near Los Angeles, California (ZIP code 90017), to within about 6 miles.
> 
> `[T1-24, T1-25, T2-E]` Your device is set to increase contrast. You’ve installed Atkinson Hyperlegible, a typeface designed for readers with low vision. Your settings indicate you likely have low vision.
> 
> `[T1-24, T2-E]` Sites can read accessibility settings without asking. Data brokers have sold categories like interest in “Disabilities” and use of corrective lenses, and the FTC has warned that insurers could use brokers’ health categories to rate people as higher risk.
> 

### Your version

Your local time is 1:15 PM. It’s Thursday. You’re connected through Los Angeles Unified School District’s network, a school district, so you’re most likely a student or a member of school staff. Together, these suggest you work in education.

Your IP address places you in or near Los Angeles, California (ZIP code 90017), to within about 6 miles.

Your device is set to increase contrast. You’ve installed Atkinson Hyperlegible, a typeface designed for readers with low vision. Your settings indicate you likely have low vision.

Sites can read accessibility settings without asking. Data brokers have sold categories like interest in “Disabilities” and use of corrective lenses, and the FTC has warned that insurers could use brokers’ health categories to rate people as higher risk.

### Notes

I want the time and day of the week text on a separate line.

I deleted ‘ you most likely work in education’ because if the person is either a student or staff and students would not be said to work in education.

The sentence “you have low vision” is redundant to the last one – it is enough to say that Hyperlegible is a typeface for readers with low vision.

---

## v28 · Engaged reader: Mac (M3) with OpenDyslexic and reduced motion, from Reddit, copied text, left the tab, Comcast home in Chicago

- **Rules fired:** T1-04, T1-36, T1-31, T1-32, T1-15, T1-28, T1-24, T1-25, T1-27 (live)
- **Conclusions:** none

### Generated (reference)

> `[T1-15]` Your local time is 9:10 PM. It’s Monday.
> 
> 
> `[T1-31, T1-32]` Your IP address places you in or near Chicago, Illinois (ZIP code 60614), to within about 3 miles. Your current internet service provider is Xfinity – which means you’re likely connected at home. The median household income in your area is $136,448 a year.
> 
> `[T1-04]` You’re visiting this page on a Mac running an Apple M3 chip.
> 
> `[T1-28]` This tab had 5 pages in its history before you arrived.
> 
> `[T1-28]` Any page can read how many pages are in a tab’s history, though not the pages themselves.
> 
> `[T1-24, T1-25]` Your device is set to reduce motion. You’ve installed OpenDyslexic, a typeface designed for readers with dyslexia.
> 
> `[T1-27]` You copied: “The unique combination of your graphics hardware, operating system and fonts produces a fingerprint ID”. You’ve left this tab 2 times, for 2 minutes in total. You’ve spent longest on “What your browser reveals” (48 seconds). Pages can see exactly what you select and copy. Pricing firms studied by the FTC say they use behavior on a page, down to mouse movements, to tailor prices. Hundreds of popular sites record this same kind of activity with session-replay tools, and some recordings have captured passwords. Researchers have screened for Parkinson’s disease from mouse movements like the ones this page recorded.
> 

### Your version

Your local time is 9:10 PM. It’s Monday.

Your IP address places you in or near Chicago, Illinois (ZIP code 60614), to within about 3 miles. Your current internet service provider is Xfinity – which means you’re likely connected at home. The median household income in your area is $136,448 a year.

You’re visiting this page on a Mac running an Apple M3 chip.

Your device is set to reduce motion. You’ve installed OpenDyslexic, a typeface designed for readers with dyslexia.

### Notes

I forgot to mention. We are going to remove all behavioral data from the inference engine, including tabs, number of pages in history, and then behavorial analytics like copying. Keep the infrastructure we have to collect that data though because we’ll be reflecting it back at the user in a different format. Just not here.

---

## v29 · Office worker: Windows 11 set to Portuguese (Brazil) first, Portuguese keyboard, company network in Seattle, weekday 2 PM

- **Rules fired:** T1-30, T1-31, T1-32, T1-11, T1-12, T1-15
- **Conclusions:** T2-C, T2-G, T2-O

### Generated (reference)

> `[T1-15, T1-32, T2-G]` Your local time is 2:20 PM. It’s Wednesday. Your IP address is registered to Puget Seafood Processing. You’re most likely at work, and Puget Seafood Processing is probably your employer.
> 
> 
> `[T1-32, T2-G]` Any site can look up who your IP address is registered to. About three in four US employers log the websites their staff visit, so yours can likely see you came here, and when. Sales software runs this same lookup on visitors to other sites, naming the company behind each visit so a sales team can follow up.
> 
> `[T1-31]` Your IP address places you in Washington.
> 
> `[T1-11, T1-30, T1-12, T2-C]` Your browser is set to Portuguese first, then English. Your keyboard is set to a Portuguese layout. Your browser’s language is set for Brazil, and your connection is in the United States. You most likely speak Portuguese at home.
> 
> `[T2-C]` Data brokers have sold “Foreign Language Household” labels for languages like Russian, Hindi, Tagalog or Cantonese, and some rate how “assimilated” to English a household is. Data vendors have sold lists of “Portuguese Speakers”.
> 
> `[T2-O]` Puget Seafood Processing’s network, your city and a browser set to Portuguese together narrow you to very few people.
> 
> `[T2-O]` Matching this against a staff directory could be enough to name you.
> 

### Your version

Your local time is 2:20 PM. It’s Wednesday. 

Your IP address is registered to Puget Seafood Processing. You’re most likely at work, and Puget Seafood Processing is probably your employer.

Any site can look up who your IP address is registered to. About three in four US employers log the websites their staff visit, so yours can likely see you came here, and when. Sales software runs this same lookup on visitors to other sites, naming the company behind each visit so a sales team can follow up.

Your IP address places you in Washington.

Your browser is set to Portuguese first, then English. Your keyboard is set to a Portuguese layout. Your browser’s language is set for Brazil, and your connection is in the United States. You most likely speak Portuguese at home.

Puget Seafood Processing’s network, your city and a browser set to Portuguese together narrow you to very few people.

Matching this against a staff directory could be enough to name you.

### Notes

The part about ‘your settings narrow you down to very few people… matching this against a staff directory could be enough to name you” is really, really good.

---

## v26 · Automated browser: headless Chrome, software renderer, running in an Amazon data center

- **Rules fired:** T1-10, T1-16, T1-19, T1-21, T1-33
- **Conclusions:** none

### Generated (reference)

> `[T1-16, T1-19]` Your local time is 4:00 AM. It’s Monday. Having trouble sleeping? This page is being read by automated software, not directly by a person.
> 
> 
> `[T1-16]` In one retailer’s survey, 39% of Americans admitted to impulse buys when shopping online late at night. Lenders watch the clock too: in German online-shopping data, orders placed between midnight and 6 AM defaulted about twice as often as average.
> 
> `[T1-10]` Your device’s clock is set to Eastern Time. Combined with your language settings, your clock gives away your region before any site asks for your location.
> 
> `[T1-33]` Your connection comes from Amazon.com, a data-center or VPN company, not a home or mobile provider. You’re most likely using a VPN, which hides your real location from this page.
> 
> `[T1-21]` But most significantly, web developers have discovered ways to circumvent privacy software like yours. This page, and many pages like it, contains a hidden image and measures your device’s attempt to render it, and does the same with a silent sound. The unique combination of your graphics hardware, operating system and fonts produces a fingerprint ID, in this case token 7c2e91d4.
> 
> `[T1-21]` Combined with your other settings, that token can pinpoint you as an individual and track your behavior across the web.
> 

### Your version

Your local time is 4:00 AM. It’s Monday. Trouble sleeping?

Your device’s clock is set to Eastern Time. Combined with your language settings, your clock gives away your region before any site asks for your location.

Your connection comes from Amazon.com, a data-center or VPN company, not a home or mobile provider. You’re most likely using a VPN, which hides your real location from this page.

Web developers have discovered ways to circumvent privacy software like yours. This page, and many pages like it, contains a hidden image and measures your device’s attempt to render it, and does the same with a silent sound. The unique combination of your graphics hardware, operating system and fonts produces a fingerprint ID, in this case token 7c2e91d4.

Combined with your other settings, that token can pinpoint you as an individual and track your behavior across the web.

### Notes

---

## v02 · Windows 11 gaming PC, RTX 4090, HDR monitor, Optimum home in Hoboken (high-income ZIP), GPC in New Jersey, Saturday night

- **Rules fired:** T1-03, T1-05, T1-31, T1-32, T1-15
- **Conclusions:** T2-A

### Generated (reference)

> `[T1-15]` Your local time is 10:05 PM. It’s Saturday.
> 
> 
> `[T1-31, T1-32]` Your IP address places you in or near Hoboken, New Jersey (ZIP code 07030), to within about 3 miles. Your current internet service provider is Optimum – which means you’re likely connected at home. The median household income in your area is $180,579 a year.
> 
> `[T1-03, T1-05]` Your computer’s graphics hardware identifies itself as NVIDIA GeForce RTX 4090, a high-end card, which suggests disposable income and a higher socioeconomic bracket. Nice rig. Your screen supports wide colour and HDR, features found mostly on higher-priced displays.
> 
> `[T1-03, T2-A]` Sites read your graphics hardware without asking. You’re likely in the top 20% of earners and have disposable income. Advertisers pay more to reach you.
> 

### Your version

Your local time is 10:05 PM. It’s Saturday.

Your IP address places you in or near Hoboken, New Jersey (ZIP code 07030), to within about 3 miles. Your current internet service provider is Optimum – which means you’re likely connected at home. The median household income in your area is $180,579 a year.

Your computer’s graphics hardware identifies itself as NVIDIA GeForce RTX 4090, a high-end card, which suggests disposable income and a higher socioeconomic bracket. Nice rig. Your screen supports wide colour and HDR, features found mostly on higher-priced displays.

Sites read your graphics hardware without asking. You’re likely in the top 20% of earners and have disposable income. Advertisers pay more to reach you.

### Notes

---

## v03 · Budget Samsung (international model), 2 GB, data saver, Spanish (Mexico), T-Mobile in Texas, 11 PM

- **Rules fired:** T1-01, T1-07, T1-08, T1-31, T1-32, T1-11, T1-12, T1-15
- **Conclusions:** T2-B, T2-D

### Generated (reference)

> `[T1-15]` Your local time is 11:10 PM. It’s Wednesday.
> 
> 
> `[T1-31]` Your IP address places you in Texas.
> 
> `[T1-32]` You’re connected through T-Mobile’s cellular network.
> 
> `[T1-32]` T-Mobile and Sprint, now one company, were fined $92 million for selling customers’ locations without consent, and the Supreme Court upheld the fines in 2026.
> 
> `[T1-07, T1-08, T2-B]` Your phone has 2 GB of memory, which is typical of lower-cost models. Your browser asks websites to use less data, a setting usually turned on to manage a limited data plan. Taken together, your phone and its settings suggest you’re managing costs carefully.
> 
> `[T2-B]` Data brokers sell households like yours on lists named “Hard Times”, “Rural and Barely Making It” and “Credit Crunched: City Families”, and grade people as “Underbanked Customers – Highly Likely” or “Payday Prospects”. Cash-advance apps have aimed ads at people living “paycheck to paycheck”.
> 
> `[T2-D]` Your browser’s language is set for Mexico, and your phone (model SM-A155F) is not sold by US carriers. Your device was most likely bought or set up outside the US.
> 
> `[T1-11]` Your browser is set to Spanish first, then English.
> 
> `[T1-11]` One data vendor sold an audience called “Android Users – Spanish Speaking”: your phone and your language.
> 

### Your version

Your local time is 11:10 PM. It’s Wednesday.

Your IP address places you in Texas.

You’re connected through T-Mobile’s cellular network.

T-Mobile and Sprint, now one company, were fined $92 million for selling customers’ locations without consent.

Your phone has 2 GB of memory, which is typical of lower-cost models. Your browser asks websites to use less data, a setting usually turned on to manage a limited data plan. Taken together, your phone and its settings suggest you’re struggling financially.

Data brokers sell households like yours on lists named “Hard Times”, “Rural and Barely Making It” and “Credit Crunched: City Families”, and grade people as “Underbanked Customers – Highly Likely” or “Payday Prospects”. Cash-advance apps have aimed ads at people living “paycheck to paycheck”.

Your browser is set to Spanish first, then English.

Your browser’s language is set for Mexico, and your phone (model SM-A155F) is not sold by US carriers. Your device was most likely bought or set up outside the US, which suggests you are a recent arrival.

Between 2012 an 2020 Immigration and Customs Enforcement spent more than $100 million on data like this to construct profiles of undocumented immigrants.

### Notes

---

## v12 · Servicemember: Android phone with data saver on a military network, Saturday evening

- **Rules fired:** T1-08, T1-35, T1-31, T1-32, T1-15
- **Conclusions:** T2-N

### Generated (reference)

> `[T1-15]` Your local time is 9:00 PM. It’s Saturday.
> 
> 
> `[T1-31]` Your IP address places you in or near Fayetteville, North Carolina (ZIP code 28307), to within about 12 miles.
> 
> `[T1-32, T1-08]` You’re connected through DoD Network Information Center, a US military network. Your browser asks websites to use less data, a setting usually turned on to manage a limited data plan.
> 
> `[T1-32, T2-N]` Researchers bought data on US servicemembers, including home addresses, net worth and religion, for as little as 12 cents a record. In 2026 the Pentagon’s Central Command told Congress it had received “multiple threat reports” of adversaries using commercial location data to target or surveil US troops. On a military network, with a phone and settings that suggest you’re watching costs: this makes you a target for predatory organizations, like lenders and for-profit colleges. Payday-loan lead data sold to advertisers carries a flag: “In Military”.
> 
> `[T1-35]` You’re on an Android phone.
> 

### Your version

Your local time is 9:00 PM. It’s Saturday.

Your IP address places you in or near Fayetteville, North Carolina (ZIP code 28307), to within about 12 miles.

You’re on an Android phone connected through DoD Network Information Center, a US military network. Your browser asks websites to use less data, a setting usually turned on to manage a limited data plan.

Researchers bought data on US servicemembers, including home addresses, net worth and religion, for as little as 12 cents a record. In 2026 the Pentagon’s Central Command told Congress it had received “multiple threat reports” of adversaries using commercial location data to target or surveil US troops. 

You’re on a military network, with a phone and settings that suggest you’re watching costs: this makes you a target for predatory organizations, like lenders and for-profit colleges. Payday-loan lead data sold to advertisers carries a flag: “In Military”.

### Notes

---

## v10 · Student: MacBook Air M3 on a university network at 2 AM, from TikTok

- **Rules fired:** T1-04, T1-36, T1-31, T1-32, T1-16
- **Conclusions:** T2-H

### Generated (reference)

> `[T1-16]` Your local time is 2:20 AM. It’s Thursday. Having trouble sleeping?
> 
> 
> `[T1-32, T2-H]` You’re connected through Massachusetts Institute of Technology’s network, so you’re most likely on campus. Being on campus at this hour suggests you live there, which usually means you’re a student.
> 
> `[T1-16]` In one retailer’s survey, 39% of Americans admitted to impulse buys when shopping online late at night. Lenders watch the clock too: in German online-shopping data, orders placed between midnight and 6 AM defaulted about twice as often as average.
> 
> `[T1-31]` Your IP address places you in or near Cambridge, Massachusetts (ZIP code 02139), to within about 3 miles.
> 
> `[T1-04]` You’re visiting this page on a Mac running an Apple M3 chip.
> 

### Your version

Your local time is 2:20 AM. It’s Thursday. Trouble sleeping?

Your IP address places you in or near Cambridge, Massachusetts (ZIP code 02139), to within about 3 miles.

You’re connected through Massachusetts Institute of Technology’s network, so you’re most likely on campus. Being on campus at this hour suggests you live there, which usually means you’re a student.

You’re visiting this page on a Mac running an Apple M3 chip.

### Notes

---

## v07 · Chrome on Linux in Berlin: German, QWERTZ keyboard, programming fonts, Deutsche Telekom home, Sunday afternoon

- **Rules fired:** T1-03, T1-18, T1-30, T1-31, T1-32, T1-11, T1-15
- **Conclusions:** none
- **Suppressed:** T2-O (outside the US; no conclusion)

### Generated (reference)

> `[T1-15]` Your local time is 3:20 PM. It’s Sunday.
> 
> 
> `[T1-31]` Your IP address places you in Germany.
> 
> `[T1-32]` Your IP address is registered to Deutsche Telekom AG.
> 
> `[T1-32]` Any site can look up who your IP address is registered to.
> 
> `[T1-03, T1-18, T1-30]` Your computer’s graphics hardware identifies itself as Mesa Intel UHD Graphics 620. Your computer has Fira Code and JetBrains Mono installed, programming fonts that don’t come with any operating system. People who install them usually write code. Your keyboard is set to a German-style QWERTZ layout.
> 
> `[T1-11]` Your browser is set to German.
> 

### Your version

Your local time is 3:20 PM. It’s Sunday.

Your IP address places you in Germany.

Your IP address is registered to Deutsche Telekom AG.

Any site can look up who your IP address is registered to.

Your computer’s graphics hardware identifies itself as Mesa Intel UHD Graphics 620. Your computer has Fira Code and JetBrains Mono installed, programming fonts that don’t come with any operating system. People who install them usually write code. Your keyboard is set to a German-style QWERTZ layout.

Your browser is set to German.

Welcome to the US. We hope you enjoy it here.

### Notes

I like “Welcome to the US. We hope you enjoy it here” better than “Have a safe trip” for travelers.

---

## v05 · Tor Browser: UTC, English, letterboxed window, randomized canvas, exit node in a German data center

- **Rules fired:** T1-10, T1-15, T1-21, T1-22, T1-33
- **Conclusions:** none
- **Suppressed:** T2-F (outside the US; no conclusion)

### Generated (reference)

> `[T1-15]` Your local time is 4:45 PM. It’s Thursday.
> 
> 
> `[T1-10]` Your device’s clock is set to Coordinated Universal Time (UTC). Combined with your language settings, your clock gives away your region before any site asks for your location.
> 
> `[T1-33]` Your connection comes from Hetzner Online, a data-center or VPN company, not a home or mobile provider. You’re most likely using a VPN, which hides your real location from this page.
> 
> `[T1-21, T1-22]` Asked to draw the same hidden image twice, your browser gave two different answers. It is disguising your device. It did measure how your device processes a silent sound, which still varies between devices and browsers. Your browser reports UTC time and a rounded window size, the pattern produced by Tor Browser’s protections.
> 
> `[T1-22]` Leaked NSA rules marked people who simply searched for or visited the sites of privacy tools like Tails.
> 

### Your version

Your local time is 4:45 PM. It’s Thursday.

Your device’s clock is set to Coordinated Universal Time (UTC). Combined with your language settings, your clock gives away your region before any site asks for your location.

Your connection comes from Hetzner Online, a data-center or VPN company, not a home or mobile provider. You’re most likely using a VPN, which hides your real location from this page.

Asked to draw the same hidden image twice, your browser gave two different answers. It is disguising your device. It did measure how your device processes a silent sound, which still varies between devices and browsers. Your browser reports UTC time and a rounded window size, the pattern produced by Tor Browser’s protections.

Using privacy protections like these sends its own kind of signal. Leaked NSA rules marked people who simply searched for or visited the sites of privacy tools like Tails. 

### Notes

---

## v13 · Government worker: Windows 11, two monitors, Intel graphics, city network in Seattle, weekday 11 AM

- **Rules fired:** T1-03, T1-09, T1-31, T1-32, T1-15
- **Conclusions:** T2-J

### Generated (reference)

> `[T1-15, T1-32, T2-J]` Your local time is 11:30 AM. It’s Wednesday. You’re connected through City of Seattle, a government network. Together, these suggest you work in government.
> 
> 
> `[T1-32]` Lobbyists aim ads at government workers like you, narrowing delivery down to a street address, individuals, and their friends and families. Ad-auction data has been used to target US political decision makers and has flowed to firms in Russia and China.
> 
> `[T1-31]` Your IP address places you in or near Seattle, Washington (ZIP code 98104), to within about 6 miles.
> 
> `[T1-03, T1-09]` Your computer’s graphics hardware identifies itself as Intel UHD Graphics 770. You’re using more than one monitor, a setup most common at a desk used for work.
> 
> `[T1-03]` Sites read your graphics hardware without asking.
> 

### Your version

Your local time is 11:30 AM. It’s Wednesday. 

Your IP address places you in or near Seattle, Washington (ZIP code 98104), to within about 6 miles.

You’re connected through City of Seattle, a government network. Together, these suggest you work in government.

Lobbyists aim ads at government workers like you, narrowing delivery down to a street address, individuals, and their friends and families. Ad-auction data has been used to target US political decision makers and has flowed to firms in Russia and China.

Your computer’s graphics hardware identifies itself as Intel UHD Graphics 770. You’re using more than one monitor, a setup most common at a desk used for work.

### Notes

---

## v17 · Windows 11 PC, RTX 4070, Creative Cloud fonts, on Starlink in rural Kentucky (low-income ZIP)

- **Rules fired:** T1-03, T1-17, T1-31, T1-32, T1-15
- **Conclusions:** T2-J
- **Suppressed:** T2-A (premium device in a low-income ZIP; no conclusion)

### Generated (reference)

> `[T1-15]` Your local time is 8:40 PM. It’s Monday.
> 
> 
> `[T1-31, T1-32]` Your IP address places you in or near Isom, Kentucky (ZIP code 41858), to within about 12 miles. You’re connected through Starlink, a satellite internet service. Over 85% of Starlink’s US customers live in mostly rural areas, so you most likely live somewhere without cable or fiber.
> 
> `[T1-31]` The median household income in your area is $45,933 a year. That’s significantly below the national median, which means you live in a poor area.
> 
> `[T1-03, T1-17]` Your computer’s graphics hardware identifies itself as NVIDIA GeForce RTX 4070, a high-end card, which suggests disposable income and a higher socioeconomic bracket. Nice rig. You have custom fonts installed from Adobe’s Creative Cloud, which means you work in or adjacent to design.
> 
> `[T2-J]` Your equipment is well above what’s typical for the area you’re connecting from. The highest wages in this ZIP code are in the agriculture, forestry, fishing and mining industry.
> 
> `[T1-03, T2-J]` Sites read your graphics hardware without asking. Advertisers can target you on exactly this gap between your equipment and your neighborhood.
> 

### Your version

Your local time is 8:40 PM. It’s Monday.

Your IP address places you in or near Isom, Kentucky (ZIP code 41858), to within about 12 miles. You’re connected through Starlink, a satellite internet service. Over 85% of Starlink’s US customers live in mostly rural areas, so you most likely live somewhere without cable or fiber.

The median household income in your area is $45,933 a year. That’s significantly below the national median, which means you live in a poor area.

Your computer’s graphics hardware identifies itself as NVIDIA GeForce RTX 4070, a high-end card, which suggests disposable income and a higher socioeconomic bracket. Nice rig. You have custom fonts installed from Adobe’s Creative Cloud, which means you work in or adjacent to design.

Your equipment is well above what’s typical for the area you’re connecting from. The highest wages in this ZIP code are in the agriculture, forestry, fishing and mining industry.

Sites read your graphics hardware without asking. Advertisers can target you on exactly this gap between your equipment and your neighborhood.

### Notes

---

## v11 · Low-memory Android (US carrier model) on public library Wi-Fi, weekday 3 PM

- **Rules fired:** T1-01, T1-07, T1-31, T1-32, T1-15
- **Conclusions:** T2-B

### Generated (reference)

> `[T1-15]` Your local time is 3:10 PM. It’s Thursday.
> 
> 
> `[T1-31]` Your IP address places you in or near New York, New York (ZIP code 10018), to within about 3 miles.
> 
> `[T1-32, T1-07, T2-B]` You’re connected through The New York Public Library’s network, a public library. Your phone has 2 GB of memory, which is typical of lower-cost models. Taken together, your phone and its settings suggest you’re managing costs carefully.
> 
> `[T2-B]` Data brokers sell households like yours on lists named “Hard Times”, “Rural and Barely Making It” and “Credit Crunched: City Families”, and grade people as “Underbanked Customers – Highly Likely” or “Payday Prospects”. Cash-advance apps have aimed ads at people living “paycheck to paycheck”.
> 
> `[T1-01]` Your phone reports its model as SM-A035U.
> 

### Your version

Your local time is 3:10 PM. It’s Thursday.

Your IP address places you in or near New York, New York (ZIP code 10018), to within about 3 miles.

Your phone reports its model as SM-A035U. It’s connected through The New York Public Library’s network, a public library. Your phone has 2 GB of memory, which is typical of lower-cost models. Taken together, your phone and its settings suggest you’re struggling financially.

Data brokers sell households like yours on lists named “Hard Times”, “Rural and Barely Making It” and “Credit Crunched: City Families”, and grade people as “Underbanked Customers – Highly Likely” or “Payday Prospects”. Cash-advance apps have aimed ads at people living “paycheck to paycheck”.

### Notes

---

## v30 · Android tablet on a prison tablet provider’s network at 1 AM

- **Rules fired:** T1-35, T1-31, T1-32, T1-16
- **Conclusions:** none

### Generated (reference)

> `[T1-16]` Your local time is 1:05 AM. It’s Tuesday. You’re up late.
> 
> 
> `[T1-16]` In one retailer’s survey, 39% of Americans admitted to impulse buys when shopping online late at night. Lenders watch the clock too: in German online-shopping data, orders placed between midnight and 6 AM defaulted about twice as often as average.
> 
> `[T1-31]` Your IP address places you in or near Dallas, Texas (ZIP code 75201), to within about 31 miles.
> 
> `[T1-32]` You’re connected through Securus Technologies, a company that runs tablets and internet access in prisons and jails.
> 
> `[T1-35]` You’re on an Android tablet.
> 

### Your version

Your local time is 1:05 AM. It’s Tuesday. You’re up late.

Your IP address places you in or near Dallas, Texas (ZIP code 75201), to within about 31 miles.

You’re on an Android tablet. It’s connected through Securus Technologies, a company that runs tablets and internet access in prisons and jails. You’re likely a security guard, or have secured access to a tablet as a prisoner. You can be sure this information is being collected and relayed to interested parties.

### Notes

So having gone through this I am liking the pattern of associating the device alongside the network information in most instances. I also prefer having the location info clauses (IP address) right under the local time.

---