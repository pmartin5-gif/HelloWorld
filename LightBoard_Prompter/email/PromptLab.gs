/** Private owner web app. Deploy with access Only myself; no credentials in HTML. */
const LBLAB = Object.freeze({settings: 'LB_PROMPT_LAB', prefix: 'LB_LAB_RECEIPT_',
  notePrefix: 'LB_LAB_NOTE_', maxBriefBytes: 4000, maxPromptBytes: 2000});

function lblOwner_(store) {
  const config = lbConfig(store);
  lbaRequire_(lbAddress(Gmail.Users.getProfile('me').emailAddress) === config.account, 'MAILBOX');
  lbaRequire_(LBAUTO.labVersion === 1, 'LAB_UPDATE_REQUIRED');
  return config;
}
function lblRows_(snapshot) {
  return Object.keys(snapshot).filter(k => k.startsWith(LBLAB.prefix)).map(k => JSON.parse(snapshot[k]))
    .sort((a, b) => b.job.receivedAt.localeCompare(a.job.receivedAt));
}
function lblFinished_(snapshot, id) {
  return !!(snapshot[LBAUTO.completedPrefix + id] || snapshot[LBAUTO.rejectedPrefix + id]);
}
function lblSummary_(record, snapshot, state) {
  const job = record.job;
  const done = JSON.parse(snapshot[LBAUTO.completedPrefix + job.id] || 'null');
  const rejected = JSON.parse(snapshot[LBAUTO.rejectedPrefix + job.id] || 'null');
  const active = state && state.jobId === job.id;
  const delivery = typeof lbdrDelivery_ === 'function' ? lbdrDelivery_(snapshot, job.id) : null;
  return {id: job.id, title: job.title, prompt: job.prompt, brief: job.generationBrief,
    createdAt: job.receivedAt, promptSha256: job.promptSha256, briefSha256: job.briefSha256,
    status: done ? 'published' : rejected ? 'rejected' : active ? state.status : 'waiting',
    runUrl: done ? 'https://github.com/' + LBGH.repository + '/actions/runs/' + done.result.runId :
      rejected ? rejected.runUrl : active && state.runId ? 'https://github.com/' + LBGH.repository + '/actions/runs/' + state.runId : null,
    version: done ? done.result.version : null,
    requestContract: job.requestContract || null, requestContractSha256: job.requestContractSha256 || null,
    sourceCommit: job.sourceCommit || (done && done.result.commitSha) || (rejected && rejected.commitSha) ||
      (active && state.sourceCommit) || null,
    runId: done ? done.result.runId : rejected ? rejected.runId : active ? state.runId || null : null,
    projectPath: job.projectPath || 'Week-8/LightBoard_Prompter',
    note: snapshot[LBLAB.notePrefix + job.id] ? JSON.parse(snapshot[LBLAB.notePrefix + job.id]).note : '',
    installedAt: delivery ? delivery.installedAt : null,
    deviceConfirmed: !!(delivery && delivery.deviceConfirmed)};
}
function lblContract_(snapshot, commit) {
  lbaRequire_(/^[a-f0-9]{40}$/.test(commit || ''), 'REQUEST_CONTRACT');
  const file = lbghGet_(snapshot, '/contents/LightBoard_Prompter/cloud/gemini-request.json?ref=' + commit);
  lbaRequire_(file.encoding === 'base64' && typeof file.content === 'string', 'REQUEST_CONTRACT');
  const text = Utilities.newBlob(Utilities.base64Decode(file.content.replace(/\s/g, ''))).getDataAsString('UTF-8');
  const contract = JSON.parse(text);
  lbaRequire_(contract.method === 'POST' && contract.url ===
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent' &&
    contract.body.contents[0].parts[0].text === '{{submitted_prompt}}' &&
    JSON.stringify(contract.headers) === JSON.stringify({'Content-Type': 'application/json'}), 'REQUEST_CONTRACT');
  return {contract, sha256: lbHash(text), sourceCommit: commit, projectPath: 'LightBoard_Prompter'};
}
function getPromptLabWorkflow() {
  return lbaLocked_((store, snapshot) => {
    lblOwner_(store);
    const state = lbaState_(snapshot);
    return lblContract_(snapshot, state && state.sourceCommit);
  });
}
function getLabReview(id) {
  return lbaLocked_((store, snapshot) => {
    lblOwner_(store);
    lbaRequire_(typeof id === 'string' && !!snapshot[LBLAB.prefix + id], 'EXPERIMENT');
    const view = lblSummary_(JSON.parse(snapshot[LBLAB.prefix + id]), snapshot, lbaState_(snapshot));
    if (!view.runId) return {steps: [], status: 'No workflow run recorded yet.'};
    lbaRequire_(/^[1-9][0-9]{0,19}$/.test(String(view.runId)), 'REVIEW');
    const run = lbghGet_(snapshot, '/actions/runs/' + view.runId);
    lbaRequire_(String(run.id) === String(view.runId) && run.head_sha === view.sourceCommit &&
      run.run_attempt === 1 && run.head_branch === 'main' && run.event === 'workflow_dispatch' &&
      run.repository.full_name === LBGH.repository && run.repository.private === false &&
      [LBAUTO.workflowPath, LBAUTO.workflowPath + '@main', LBAUTO.workflowPath + '@refs/heads/main'].includes(run.path) &&
      run.display_title.startsWith('Lightboard email ' + id + ' '), 'REVIEW');
    const jobs = lbghGet_(snapshot, '/actions/runs/' + view.runId + '/attempts/1/jobs?per_page=100');
    lbaRequire_(jobs.total_count === 1 && jobs.jobs.length === 1 &&
      String(jobs.jobs[0].run_id) === String(view.runId) && jobs.jobs[0].name === 'email-to-panel', 'REVIEW');
    return {status: run.status, conclusion: run.conclusion, sourceCommit: run.head_sha,
      steps: (jobs.jobs[0].steps || []).map(s => ({name: s.name, status: s.status, conclusion: s.conclusion || null}))};
  });
}
function lblBrief_(snapshot, commit) {
  const file = lbghGet_(snapshot, '/contents/LightBoard_Prompter/generationBrief.md?ref=' + commit);
  lbaRequire_(file.encoding === 'base64' && typeof file.content === 'string', 'BRIEF');
  const document = Utilities.newBlob(Utilities.base64Decode(file.content.replace(/\s/g, ''))).getDataAsString('UTF-8');
  lbaRequire_(document.split('```text\n').length === 2, 'BRIEF');
  return document.split('```text\n')[1].split('```')[0].trim();
}
function doGet() {
  lblOwner_(PropertiesService.getScriptProperties());
  return HtmlService.createHtmlOutputFromFile('PromptLabPage').setTitle('Lightboard Prompt Lab')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}
function getPromptLab(includeBrief) {
  return lbaLocked_((store, snapshot) => {
    lblOwner_(store);
    if (typeof lbdrRefresh_ === 'function') lbdrRefresh_(store, snapshot);
    let state = lbaState_(snapshot);
    // Refresh the reserved run before deciding whether recovery is available.
    // Polling reconciles evidence only; it never dispatches another generation.
    if (state && state.dispatchId) {
      lbaPoll_(store, snapshot, state);
      state = lbaState_(snapshot);
    }
    const mode = JSON.parse(snapshot[LBLAB.settings] || '{"active":false}');
    return {labActive: mode.active === true, processingActive: !!(state && state.active),
      delivery: typeof lbdrDelivery_ === 'function' ? lbdrDelivery_(snapshot, state && state.lastPublished && state.lastPublished.jobId) : null,
      status: state ? state.status : 'not_started', activeJobId: state ? state.jobId || null : null,
      activeRunUrl: state && state.runId ? 'https://github.com/' + LBGH.repository + '/actions/runs/' + state.runId : null,
      retryTarget: state && !state.active && state.dispatchId && state.runId ?
        {jobId: state.jobId, runId: state.runId} : null,
      nextBuildAfter: state && state.notBeforeMs > Date.now() ? new Date(state.notBeforeMs).toISOString() : null,
      sourceCommit: state ? state.sourceCommit : null,
      ...(includeBrief && state ? {defaultBrief: lblBrief_(snapshot, state.sourceCommit)} : {}),
      experiments: lblRows_(snapshot).slice(0, 30).map(r => lblSummary_(r, snapshot, state))};
  });
}
function submitLabExperiment(input) {
  return lbaLocked_((store, snapshot) => {
    const config = lblOwner_(store), state = lbaState_(snapshot);
    lbaRequire_(state && state.mode === 'continuous' && state.active, 'PROCESSING_PAUSED');
    lbaRequire_(input && /^[a-f0-9]{32}$/.test(input.requestId || ''), 'EXPERIMENT');
    const prompt = lbPrompt(String(input.prompt || '').replace(/\r\n?/g, '\n').trim());
    const brief = String(input.brief || '').replace(/\r\n?/g, '\n').trim();
    const title = String(input.title || 'Untitled experiment').trim();
    lbaRequire_(title.length <= 64 && lbBytes(prompt) <= LBLAB.maxPromptBytes &&
      lbBytes(brief) <= LBLAB.maxBriefBytes && brief.split('{{creative_prompt}}').length === 2 &&
      !brief.includes('```') && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffd]/.test(brief), 'BRIEF');
    const id = 'lb-' + lbHash(config.account).slice(0, 12) + '-lab' + input.requestId;
    const key = LBLAB.prefix + id;
    const briefSha256 = lbHash('```text\n' + brief + '\n```\n');
    if (snapshot[key]) {
      const previous = JSON.parse(snapshot[key]);
      lbaRequire_(previous.job.promptSha256 === lbHash(prompt) && previous.job.briefSha256 === briefSha256, 'EXPERIMENT');
      return {accepted: true, experiment: lblSummary_(previous, snapshot, state)};
    }
    // One explicit experiment at a time. A lost browser reply reuses requestId.
    lbaRequire_(!lblRows_(snapshot).some(r => !lblFinished_(snapshot, r.job.id)), 'EXPERIMENT_PENDING');
    lbghCheckSource_(snapshot, state.sourceCommit, state.workflowId, LBAUTO);
    lbghCheckFile_(snapshot, LBAUTO.workflowPath, state.sourceCommit, LBAUTO.workflowSha256);
    const request = lblContract_(snapshot, state.sourceCommit);
    lbaRequire_(input.requestContractSha256 === request.sha256, 'REQUEST_CONTRACT');
    const record = {schemaVersion: 1, outcome: 'received', job: {id, origin: 'prompt_lab', title,
      sender: config.account, prompt, promptSha256: lbHash(prompt), generationBrief: brief, briefSha256,
      requestContract: request.contract, requestContractSha256: request.sha256, sourceCommit: state.sourceCommit,
      projectPath: request.projectPath,
      receivedAt: new Date(Date.now()).toISOString()}};
    lbaRequire_(lbBytes(JSON.stringify(record)) <= 8000, 'EXPERIMENT_TOO_LARGE');
    lbSet(store, snapshot, LBLAB.settings, {schemaVersion: 1, active: true});
    lbSet(store, snapshot, key, record);
    return {accepted: true, experiment: lblSummary_(record, snapshot, state)};
  });
}
function resumeEmailFromLab() {
  return lbaLocked_((store, snapshot) => {
    lblOwner_(store);
    lbaRequire_(!lblRows_(snapshot).some(r => !lblFinished_(snapshot, r.job.id)), 'EXPERIMENT_PENDING');
    lbSet(store, snapshot, LBLAB.settings, {schemaVersion: 1, active: false});
    return {labActive: false};
  });
}
function continueAfterRejectedBuild() {
  const resolved = lbaLocked_((store, snapshot) => {
    lblOwner_(store);
    const state = lbaState_(snapshot);
    lbaRequire_(state && !state.active && state.dispatchId && state.runId, 'HELD_JOB');
    const run = lbaRun_(lbghGet_(snapshot, '/actions/runs/' + state.runId), state);
    lbaRequire_(run.status === 'completed' && run.conclusion === 'failure', 'HELD_JOB');
    const data = lbghGet_(snapshot, '/actions/runs/' + run.id + '/attempts/1/jobs?per_page=100');
    lbaRequire_(data.total_count === 1 && Array.isArray(data.jobs) && data.jobs.length === 1, 'PUBLICATION_UNCERTAIN');
    const job = data.jobs[0], steps = job.steps || [];
    const publication = steps.filter(s => s.name === 'Publish firmware for automatic installation');
    const failedCode = steps.filter(s => ['Validate animation code boundary', 'Compile firmware and recovery'].includes(s.name) && s.conclusion === 'failure');
    lbaRequire_(String(job.run_id) === state.runId && job.name === 'email-to-panel' &&
      job.conclusion === 'failure' && publication.length === 1 && publication[0].conclusion === 'skipped' &&
      failedCode.length === 1, 'PUBLICATION_UNCERTAIN');
    const rejected = {schemaVersion: 1, jobId: state.jobId, runId: state.runId, runUrl: run.html_url,
      promptSha256: state.promptSha256, commitSha: state.sourceCommit, failedStep: failedCode[0].name,
      published: false, deviceConfirmed: false};
    lbSet(store, snapshot, LBAUTO.rejectedPrefix + state.jobId, rejected); // Save BEFORE release.
    state.lastRejected = rejected;
    ['jobId', 'promptSha256', 'dispatchId', 'dispatchMs', 'runId', 'result', 'briefSha256'].forEach(k => delete state[k]);
    state.status = 'rejected_build_recorded';
    lbaSave_(store, snapshot, state);
    return {resolved: true};
  });
  return resolved && resolved.resolved ? startContinuousEmail() : resolved;
}

/** One owner click creates one fresh attempt; never re-runs a GitHub run. */
function retryFailedGeneration(jobId, runId) {
  return lbaLocked_((store, snapshot) => {
    lblOwner_(store);
    lbaRequire_(typeof jobId === 'string' && /^lb-[a-f0-9]{12}-[a-zA-Z0-9]{1,64}$/.test(jobId) &&
      typeof runId === 'string' && /^[1-9][0-9]{0,19}$/.test(runId), 'RETRY_TARGET');
    const state = lbaState_(snapshot), intentKey = 'LB_503_RETRY_' + runId;
    let intent = JSON.parse(snapshot[intentKey] || 'null');
    if (intent) {
      lbaRequire_(intent.originalJobId === jobId && intent.originalRunId === runId, 'RETRY_TARGET');
      // A delayed reply or second click stays bound to the old failure, even if
      // the new attempt has since failed too. It must not retry that new failure.
      if (!state || state.jobId !== jobId || state.runId !== runId || !state.dispatchId) {
        const receipt = JSON.parse(snapshot[intent.receiptKey] || 'null');
        lbaRequire_(receipt && receipt.job.id === intent.retryJobId &&
          receipt.job.retryOfJobId === jobId && receipt.job.retryOfRunId === runId, 'RETRY_TARGET');
        return {status: 'retry_already_queued', jobId: intent.retryJobId, originalRunId: runId};
      }
    }
    lbaRequire_(state && state.mode === 'continuous' && !state.active && state.dispatchId &&
      state.jobId === jobId && state.runId === runId && !state.result &&
      !snapshot[LBAUTO.completedPrefix + jobId], 'RETRY_TARGET');
    const run = lbaRun_(lbghGet_(snapshot, '/actions/runs/' + runId + '/attempts/1'), state);
    lbaRequire_(run.status === 'completed' && run.conclusion === 'failure', 'RETRY_NOT_503');
    const jobs = lbghGet_(snapshot, '/actions/runs/' + runId + '/attempts/1/jobs?per_page=100');
    lbaRequire_(jobs.total_count === 1 && Array.isArray(jobs.jobs) && jobs.jobs.length === 1, 'PUBLICATION_UNCERTAIN');
    const job = jobs.jobs[0], steps = job.steps || [];
    const generation = steps.filter(s => s.name === 'Generate one new animation with Gemini' && s.conclusion === 'failure');
    lbaRequire_(Number.isSafeInteger(job.id) && job.id > 0 && String(job.run_id) === runId &&
      job.name === 'email-to-panel' && job.conclusion === 'failure' && generation.length === 1 &&
      steps.filter(s => s.conclusion === 'failure').length === 1, 'RETRY_NOT_503');
    ['Validate animation code boundary', 'Compile firmware and recovery',
      'Publish firmware for automatic installation', 'Record email publication'].forEach(name =>
      lbaRequire_(steps.filter(s => s.name === name && s.conclusion === 'skipped').length === 1, 'PUBLICATION_UNCERTAIN'));
    lbaRequire_(Number.isSafeInteger(generation[0].number) && generation[0].number > 0, 'RETRY_NOT_503');
    const log = lbghStepLog_(snapshot, job.id, generation[0].number, true);
    lbaRequire_(/(?:^|\n)(?:\d{4}-\d\d-\d\dT[0-9:.]+Z\s+)?STOP: HTTP 503:/.test(log) &&
      !log.includes('LIGHTBOARD_CANDIDATE_'), 'RETRY_NOT_503');
    // Users may have clicked GitHub's Re-run button. Only completed, wholly
    // skipped reruns are harmless; a queued or running rerun stays reserved.
    const latest = lbghGet_(snapshot, '/actions/runs/' + runId);
    lbaRun_({...latest, run_attempt: 1}, state);
    lbaRequire_(Number.isSafeInteger(latest.run_attempt) && latest.run_attempt >= 1 &&
      latest.status === 'completed', 'RETRY_RUN_ACTIVE');
    if (latest.run_attempt === 1) lbaRequire_(latest.conclusion === 'failure', 'RETRY_NOT_503');
    else {
      const rerun = lbghGet_(snapshot, '/actions/runs/' + runId + '/jobs?per_page=100');
      lbaRequire_(latest.conclusion === 'skipped' && rerun.total_count === 1 &&
        Array.isArray(rerun.jobs) && rerun.jobs.length === 1 &&
        String(rerun.jobs[0].run_id) === runId && rerun.jobs[0].name === 'email-to-panel' &&
        rerun.jobs[0].conclusion === 'skipped' && !(rerun.jobs[0].steps || []).length, 'RETRY_RUN_ACTIVE');
    }
    const originals = Object.keys(snapshot).filter(k => k.startsWith('LB_MSG_') || k.startsWith(LBLAB.prefix))
      .map(k => JSON.parse(snapshot[k])).filter(r => r.outcome === 'received' && r.job && r.job.id === jobId);
    lbaRequire_(originals.length === 1 && originals[0].job.promptSha256 === state.promptSha256 &&
      lbHash(originals[0].job.prompt) === state.promptSha256, 'RETRY_TARGET');
    const original = originals[0].job, isLab = original.origin === 'prompt_lab';
    const labActive = JSON.parse(snapshot[LBLAB.settings] || '{"active":false}').active === true;
    lbaRequire_(isLab ? labActive && original.sourceCommit === state.sourceCommit &&
      original.briefSha256 === state.briefSha256 &&
      lbHash('```text\n' + original.generationBrief + '\n```\n') === state.briefSha256 :
      !labActive && !original.generationBrief && lbSenderAllowed_(original.sender, lbConfig(store)), 'RETRY_TARGET');
    const sourceCommit = intent ? intent.sourceCommit : lbghGet_(snapshot, '/commits/main').sha;
    const workflowId = lbghCheckSource_(snapshot, sourceCommit, state.workflowId, LBAUTO);
    lbghCheckFile_(snapshot, LBAUTO.workflowPath, sourceCommit, LBAUTO.workflowSha256);
    lbghCheckFile_(snapshot, 'LightBoard_Prompter/device/foundation-lock.json', sourceCommit,
      '0b3da3f8e090b5d525d9bfe0d32016c563dde5aa310d16a84608c2dafc315931');
    const before = lblContract_(snapshot, state.sourceCommit), after = lblContract_(snapshot, sourceCommit);
    lbaRequire_(before.sha256 === after.sha256 && (!isLab || original.requestContractSha256 === before.sha256) &&
      (isLab || lbHash(lblBrief_(snapshot, state.sourceCommit)) === lbHash(lblBrief_(snapshot, sourceCommit))), 'RETRY_SETTINGS_CHANGED');
    const retryId = jobId.slice(0, 16) + 'retry' + runId;
    const receiptKey = isLab ? LBLAB.prefix + retryId : 'LB_MSG_retry' + runId;
    if (!intent) {
      intent = {schemaVersion: 1, originalJobId: jobId, originalRunId: runId, retryJobId: retryId,
        receiptKey, sourceCommit, requestedAt: new Date(Date.now()).toISOString()};
      lbSet(store, snapshot, intentKey, intent); // Durable owner intent before any release.
    }
    const rejected = {schemaVersion: 1, jobId, runId, runUrl: run.html_url,
      promptSha256: state.promptSha256, commitSha: state.sourceCommit,
      failedStep: generation[0].name, failedAttempt: 1, httpStatus: 503, published: false, deviceConfirmed: false};
    const rejectionKey = LBAUTO.rejectedPrefix + jobId;
    lbaRequire_(!snapshot[rejectionKey] || snapshot[rejectionKey] === JSON.stringify(rejected), 'RETRY_TARGET');
    lbSet(store, snapshot, rejectionKey, rejected);
    const retry = {schemaVersion: 1, outcome: 'received', job: {...original, id: retryId,
      retryOfJobId: jobId, retryOfRunId: runId, retryRequestedAt: intent.requestedAt,
      ...(isLab ? {sourceCommit, requestContract: after.contract, requestContractSha256: after.sha256} : {})}};
    lbaRequire_(lbBytes(JSON.stringify(retry)) <= 8000 &&
      (!snapshot[receiptKey] || snapshot[receiptKey] === JSON.stringify(retry)), 'RETRY_TARGET');
    lbSet(store, snapshot, receiptKey, retry);
    state.lastRejected = rejected;
    ['jobId', 'promptSha256', 'dispatchId', 'dispatchMs', 'runId', 'result', 'briefSha256'].forEach(k => delete state[k]);
    state.sourceCommit = sourceCommit; state.workflowId = workflowId;
    state.active = true; state.status = 'retry_queued';
    lbaCreateTrigger_(); // If this fails, the held state and durable intent remain recoverable.
    lbaSave_(store, snapshot, state); // Release only after rejection and retry receipt exist.
    return {status: 'retry_queued', jobId: retryId, originalRunId: runId};
  });
}
function saveLabObservation(id, note) {
  return lbaLocked_((store, snapshot) => {
    lblOwner_(store);
    lbaRequire_(typeof id === 'string' && snapshot[LBLAB.prefix + id] &&
      typeof note === 'string' && note.length <= 500 && lbBytes(note) <= 2000, 'EXPERIMENT');
    lbSet(store, snapshot, LBLAB.notePrefix + id, {note});
    return {saved: true}; // A personal observation, never an authenticated device report.
  });
}
