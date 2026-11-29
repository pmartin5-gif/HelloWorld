# Prompt experiments on the actual Lightboard

## November 29 model-quality experiment — prepared locally

The owner requested the most advanced free API model and maximum output budget for a first quality comparison. The new request selects `gemini-4-hydrogen`, `maxOutputTokens: 65536` and its default supported `high` thinking level. Google lists Hydrogen on the free API tier; Carbon, Argon and Neon require paid API access. The 65,536 ceiling includes thinking and output and is the maximum for one synchronous GenerateContent response. Larger advertised 1M-token outputs require a separate long-decode continuation/background workflow, which this one-request pipeline does not implement. Sources checked November 29: [model selection](https://aistudio.google.com/docs/choosing-a-model), [Hydrogen limits and free pricing](https://aistudio.google.com/docs/models/gemini-4-hydrogen), [migration](https://aistudio.google.com/docs/whats-new-gemini-4-hydrogen).

Standing instructions, creative-prompt handling, sealed firmware, compiler and device checks are unchanged. New requests use Hydrogen only; historical Flash-Lite records remain rebuildable. The client allows 10 minutes for one response, up to 8 MiB transport JSON and 1 MiB candidate text; the scene validator shares the new candidate bound so the old 64 KiB text limit does not silently obstruct the larger token budget. Existing compiled-image slot checks still apply. No automatic retry or paid fallback is added.

Local validation: 33 focused Python and 17 Node checks passed, including new model/settings/request metadata, larger complete responses across the client/validator boundary, size enforcement, saved-response compatibility and lab request agreement. No live Gemini request was made during these checks. Activation still requires publishing the changed sources, updating the live lab server/HTML, refreshing the idle scheduler source pin and redeploying the existing owner-only web app. The live lab currently has the earlier transparency UI but reports `LB_GH_HTTP` fetching the unpublished contract; publishing the contract and refreshing the pin are required to restore sending. This paragraph does not claim live activation or account-specific Hydrogen quota verification.

The lab lets the owner edit Gemini's standing instructions and a creative prompt, send one experiment through the existing generation/build/publication path, and judge it on the real panel. There is no animation preview or separate model-generated substitute for the panel. Model, key, pinned toolchain, sealed runtime and OTA download/boot checks are reused.

## Setup status

**November 27 transparency update — implemented locally, not deployed:** The new interface shows the complete non-secret API request, separate saved experiment requests, QA/QC methods and source links, and on-demand original-run step results. The request definition in [cloud/gemini-request.json](../cloud/gemini-request.json) is shared by the Python client and the lab. Generation records retain the actual request specification without the key. No new model request or device update is needed to validate this interface change.

To activate this update, publish the changed generator and new contract file together, update the existing Apps Script **Automatic.gs**, **PromptLab.gs** and **PromptLabPage.html**, refresh the idle scheduler source pin, then redeploy the existing owner-only web app. The workflow YAML and its hash are unchanged. Do not refresh a source pin while an experiment is pending: a saved request is tied to its original commit, and the scheduler refuses to silently dispatch it under another version. The new lab disables sending if the pinned request definition is unavailable. Updating the HTML alone is insufficient.

The older deployed version is described below; its original deployment evidence does not establish deployment of this update.

Implementation commit `77e702d` is pushed and verified. The matching scheduler, server and HTML are saved in the existing Apps Script project. Web app Version1 is deployed as the bot owner with access **Only myself**. Owner sign-in and the real deployed form check are complete; no new model request or board update has been made while building the lab. The private deployment URL is kept in local ignored evidence and supplied directly to the owner.

- Existing workflow: optional `generation_brief` input. Empty uses the standing file byte-for-byte. An experiment freezes its edited brief and exact SHA before generation and binds the same file at generation, compilation and result recording.
- Existing **Automatic.gs**: updated matching workflow hash, isolated lab receipts and testing-mode selection. Do not install this ahead of the workflow push.
- Add server script **PromptLab.gs** from [PromptLab.gs](PromptLab.gs).
- Add HTML file **PromptLabPage.html** from [PromptLabPage.html](PromptLabPage.html). Use that distinct name; the server loads PromptLabPage.
- Code/Inbox, Queue, Github, Diagnose and the manifest stay unchanged. Existing Gmail-readonly/external-request/timer authorization and stored token/key suffice.
- Deploy as a **Web app**, executing as the bot owner, with access **Only myself**. The lab is an owner control panel. Keep its URL private; do not select public/anonymous access. No credentials are sent to the HTML.
- After a deliberate source update, refresh the scheduler source pin with startContinuousEmail when no job is reserved.

## Existing rejected email

Run45905216109/job140200232089 failed at Validate animation code boundary: unsupported function esp_random. Compile, publish and final result steps were skipped; no publication occurred from that run. On November26 at5:46PM, continueAfterRejectedBuild verified and archived this rejection without retrying the email, refreshed the source pin and restored active continuous processing with no reserved job. The lab's **Continue after rejected build** verifies the original run/binding, a validation or compilation failure and an explicitly skipped publication step, then archives a rejection marker before releasing it. It does not regenerate the old email. A failed/uncertain publication is not released through this control.

## Using the lab

1. Open the private deployed lab while signed into **ixdbot.beepboop@gmail.com**. If a browser with several Google accounts shows Page Not Found, use an Incognito/private window signed into only this account; [Apps Script does not support multi-login](https://developers.google.com/apps-script/guides/support/troubleshooting).
2. Name the version and enter a test prompt. Reuse a prompt while varying instructions to compare interpretation.
3. Edit the standing instructions in the page. Keep one `{{creative_prompt}}` placeholder. **All communications to Gemini · draft** shows the method, endpoint, non-secret application headers, complete combined message and explicit generation settings. These edits belong to this experiment; they do not edit the ordinary email brief in GitHub.
4. Click **Send to Lightboard**. This saves one immutable experiment and switches to testing mode. A build already underway finishes first; new email jobs wait while you test. A repeated/lost browser response reuses the same experiment ID, rather than generating twice.
5. Follow **Open build progress**, then watch the actual Lightboard. Compilation/publication and the feed delivery interval take several minutes. A published result means available firmware, not an authenticated installation acknowledgment.
6. Save observations beside that version: tone, shape, color, brightness, timing and movement. Select a past version to load its instructions/prompt; editing it creates a new experiment when explicitly sent. Download an experiment as JSON if useful.
7. Click **Resume email processing** when finished. Testing mode remains selected until this control is used, so outside email does not overwrite experiments while you judge them. An unfinished experiment must be completed or its confirmed pre-publication rejection resolved first.

## What is communicated, and what reviews it

The active generator sends a single user message containing only the selected fenced brief with the creative prompt inserted. It explicitly requests one candidate, 8,192 output tokens and minimal thinking from Gemini 3.5 Flash-Lite. Authentication adds the private API-key header; normal HTTP transport headers are outside the displayed JSON. There is no supplied system/developer message, conversation history, tool, file attachment, schema or explicit safety-settings override. Repository instruction files, email metadata, experiment titles, observations, firmware source and compiler errors are not automatically included. Provider-internal instructions and unspecified defaults cannot be inspected by this application.

The **QA, QC and review** panel describes input/hash/source binding, response completeness and size checks, the exact C++ call restrictions, sealed-source checks, compilation, binary/slot/hash checks, publication readbacks, device download and boot health, authenticated installation reports, and human visual review. Links resolve to the recorded source commit so the complete implementation and allowlists are available. This catalog describes methods; it does not claim they passed for a selected experiment. **Load selected experiment’s check results** reads the bound original GitHub run, preserving failures, skips and pending steps exactly. Loaded results include a timestamp and are refreshed explicitly. Full response and compiler details remain in build logs.

The automatic path does not render a preview, score visual quality, analyze clipping, repair code or send QA feedback to Gemini. Passing the lexical C++ boundary check and compilation is not a proof of bounded execution or visual correctness. Infrastructure regression tests are separate from per-experiment checks. Human observations remain separate from authenticated installation evidence. An explicit email retry creates a fresh generation; an explicitly authorized correction to a saved response can be compiled without a Gemini call.

Each new experiment retains its request template, definition SHA-256 and source commit. Its saved request is shown separately from the draft and included in JSON export, along with any explicitly loaded check results. A snapshot establishes intended submission, not API receipt; successful generation records also retain the actual request used. Older experiments without a request definition are labeled incomplete rather than reconstructed from current settings. This is experiment-level visibility, not a global ledger of all external/manual Gemini sessions.

Other entry points are disclosed in the interface: [test_gemini_api.py](../test_gemini_api.py) sends the fixed API diagnostic (512 output tokens, explicitly selected model/thinking) or performs a metadata GET; [check_api_connection.py](../check_api_connection.py) checks connectivity without generation. [modelVerification.md](../modelVerification.md) links the archived manual prompts, correction feedback, outputs and desktop preview/compilation reviews. Those historical methods are not active automatic gates.

One experiment may be pending at a time. The existing six-minute interval after publication is retained. Holding/testing mode is not a device acknowledgment. The powered ESP32 needs Wi-Fi; Arduino IDE and the Mac are not required during normal cloud-to-board delivery. Never Upload the visible bootstrap sketch to test an experiment.

## Boundaries

Each explicit experiment sends one Gemini3.5Flash-Lite request through the existing free-project key, with billing disabled/no automatic retry/paid fallback. This does not make generation unlimited; service quota failures pause normally. The public GitHub workflow receives the creative prompt and edited brief, as with existing creative email builds; use ordinary creative material.

Prompts/instructions/observations stay as private experiment records in the Apps Script project; only the existing publisher's firmware assets/feed are released. Existing history/storage limits remain. The HTML receives no API key or GitHub token. UI status never fabricates a device report, and observations are personal notes, not queue installation events. Full regression and creative-quality tests are not run on every experiment.

Focused checks cover brief freezing/default compatibility/tampering, lab/email isolation, duplicate sends, experiment history and notes, and truthful pre-publication rejection release. The interface was inspected locally without dispatching. The private deployment and live form check are complete: standing instructions loaded (2,417 bytes), email processing active, empty experiment history and blank prompt with Send disabled as expected. No experiment was submitted during verification. A live edited-brief generation/install remains unverified until the user sends an experiment.

References: [Apps Script web apps](https://developers.google.com/apps-script/guides/web), [HTML server calls](https://developers.google.com/apps-script/guides/html/communication), [HTML restrictions](https://developers.google.com/apps-script/guides/html/restrictions).
