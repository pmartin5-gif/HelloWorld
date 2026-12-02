'use strict';
// Focused scheduling checks only; no Gmail/GitHub/model/board requests.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');
const source = readFileSync(join(__dirname, '../email/Automatic.gs'), 'utf8');
const labSource = readFileSync(join(__dirname, '../email/PromptLab.gs'), 'utf8');
const inboxSource = readFileSync(join(__dirname, '../email/Inbox.gs'), 'utf8');
const senderPolicySource = inboxSource.slice(inboxSource.indexOf('function lbSenderAllowed_('),
  inboxSource.indexOf('function lbHeader('));
const hash = text => crypto.createHash('sha256').update(text).digest('hex');
const contractText = readFileSync(join(__dirname, '../cloud/gemini-request.json'), 'utf8');
const commit = 'a'.repeat(40), repository = 'pmartin5-gif/HelloWorld';
const foundation = JSON.parse(readFileSync(join(__dirname, '../device/foundation-lock.json'))).foundation_id;

function harness() {
  let now = Date.parse('2026-11-26T22:00:00Z'), timers = [], uuid = 0, posts = 0, complete = false;
  const payloads = [];
  let conclusion = 'success', crashAfterMarker = false;
  const data = {LB_ACTIVE_CONFIG: JSON.stringify({account: 'bot@example.test', allowedSenders: ['owner@example.test']}),
    LB_QUEUE_JOB_old: 'untouched'};
  const state = () => JSON.parse(data.LB_EMAIL_PILOT || 'null');
  const run = () => ({id: 100 + posts, workflow_id: 7, head_sha: state().sourceCommit, head_branch: 'main',
    event: 'workflow_dispatch', run_attempt: 1, path: '.github/workflows/lightboard-email-pilot.yml',
    repository: {full_name: repository, private: false},
    display_title: 'Lightboard email ' + state().jobId + ' ' + state().dispatchId,
    html_url: 'https://github.com/' + repository + '/actions/runs/' + (100 + posts),
    status: complete ? 'completed' : 'in_progress', conclusion: complete ? conclusion : null});
  const report = () => ({schemaVersion: 1, operation: 'email_pilot', result: 'published',
    jobId: state().jobId, dispatchId: state().dispatchId, promptSha256: state().promptSha256,
    commitSha: state().sourceCommit, runId: String(run().id), runAttempt: 1, repository,
    workflowPath: '.github/workflows/lightboard-email-pilot.yml', foundation, published: true,
    modelRequests: 1, automaticUpdates: true, deviceConfirmed: false,
    version: 'ota-pilot-' + 'b'.repeat(24), sha256: 'c'.repeat(64), bytes: 1000000,
    ...(state().briefSha256 ? {briefSha256: state().briefSha256} : {})});
  const store = {getProperties: () => ({...data}), getProperty: k => data[k] || null,
    setProperty: (k, v) => {data[k] = v;}};
  const context = vm.createContext({Date: class extends Date {static now() {return now;}},
    console: {log() {}}, LockService: {getScriptLock: () => ({tryLock: () => true, releaseLock() {}})},
    PropertiesService: {getScriptProperties: () => store},
    ScriptApp: {getProjectTriggers: () => timers, deleteTrigger: t => {timers = timers.filter(x => x !== t);},
      newTrigger: name => ({timeBased() {return this;}, everyMinutes() {return this;},
        create() {timers.push({getHandlerFunction: () => name});}})},
    Utilities: {getUuid: () => (++uuid).toString(16).padStart(32, '0'),
      base64Decode: text => Buffer.from(text, 'base64'),
      newBlob: bytes => ({getDataAsString: () => bytes.toString('utf8')})},
    Gmail: {Users: {getProfile: () => ({emailAddress: 'bot@example.test'})}},
    lbReport: x => x, lbHash: hash, lbAddress: x => x, lbConfig: () => JSON.parse(data.LB_ACTIVE_CONFIG),
    lbBytes: x => Buffer.byteLength(x), lbPrompt: x => x,
    lbSet(st, snapshot, key, value) {
      const text = JSON.stringify(value); st.setProperty(key, text); snapshot[key] = text;
      if (crashAfterMarker && key.startsWith('LB_EMAIL_PUBLISHED_')) {
        crashAfterMarker = false; throw new Error('simulated interruption after durable publication receipt');
      }
    },
    LBGH: {repository}, processInbox: () => ({status: 'record_only'}),
    lbghCheckSource_: () => '7',
    lbghCheckFile_(snapshot, path, sourceCommit, expectedHash) {
      assert.equal(sourceCommit, commit);
      const bytes = readFileSync(join(__dirname, '../..', path));
      assert.equal(hash(bytes), expectedHash);
    },
    lbghApi_(snapshot, method, path, body) {posts++; payloads.push(body); throw new Error('lost POST response');},
    lbghStepLog_: () => report(),
    lbghGet_(snapshot, path) {
      if (path === '/commits/main') return {sha: commit};
      if (path.startsWith('/contents/') && path.includes('/gemini-request.json?ref='))
        return {encoding: 'base64', content: Buffer.from(contractText).toString('base64')};
      if (path.startsWith('/contents/') && path.includes('/generationBrief.md?ref='))
        return {encoding: 'base64', content: readFileSync(join(__dirname, '../generationBrief.md')).toString('base64')};
      if (path.includes('/jobs?')) return {total_count: 1, jobs: [{id: 200, run_id: run().id,
        name: 'email-to-panel', conclusion, steps: conclusion === 'failure' ? [
          {name: 'Validate animation code boundary', conclusion: 'failure'},
          {name: 'Publish firmware for automatic installation', conclusion: 'skipped'}
        ] : [{name: 'Record email publication', conclusion: 'success', number: 11}]}]};
      return path.includes('/runs?') ? {workflow_runs: [run()]} : run();
    }});
  vm.runInContext(senderPolicySource, context);
  vm.runInContext(source, context);
  vm.runInContext(labSource, context);
  return {context, data, state, payloads, get posts() {return posts;}, get timers() {return timers.length;},
    advance: ms => {now += ms;}, finish: result => {complete = true; conclusion = result || 'success';},
    crashNextMarker: () => {crashAfterMarker = true;},
    receipt(id, offset = 1) {
      const prompt = 'Scene ' + id;
      data['LB_MSG_' + id] = JSON.stringify({outcome: 'received', job: {id: 'lb-123456789abc-' + id,
        sender: 'owner@example.test', prompt, promptSha256: hash(prompt), receivedAt: new Date(now + offset).toISOString()}});
    }};
}

test('two new emails publish serially; repeated starts and ticks never resend; timer stays active', () => {
  const h = harness(), c = h.context;
  c.startContinuousEmail(); const cutoff = h.state().startMs;
  h.receipt('old', -1); h.receipt('first', 1); h.receipt('second', 2);
  c.startContinuousEmail(); assert.equal(h.state().startMs, cutoff); assert.equal(h.timers, 1);
  c.emailPilotTick(); assert.equal(h.posts, 1); assert.equal(h.state().jobId, 'lb-123456789abc-first');
  c.emailPilotTick(); assert.equal(h.posts, 1);
  h.finish(); c.emailPilotTick();
  assert.equal(h.state().status, 'delivery_interval'); assert.equal(h.state().active, true);
  assert.ok(h.data['LB_EMAIL_PUBLISHED_lb-123456789abc-first']);
  c.emailPilotTick(); assert.equal(h.posts, 1);
  h.advance(2 * 60 * 1000 - 1); c.emailPilotTick(); assert.equal(h.posts, 1);
  h.advance(1); c.emailPilotTick(); assert.equal(h.posts, 2);
  assert.equal(h.state().jobId, 'lb-123456789abc-second');
  c.emailPilotTick(); assert.equal(h.state().active, true); assert.equal(h.timers, 1);
  h.advance(2 * 60 * 1000); c.emailPilotTick(); assert.equal(h.posts, 2);
  assert.equal(h.state().status, 'waiting_for_new_email'); assert.equal(h.data.LB_QUEUE_JOB_old, 'untouched');
  const receipt = JSON.parse(h.data['LB_EMAIL_PUBLISHED_lb-123456789abc-second']);
  assert.equal(receipt.result.deviceConfirmed, false);
});

test('interruption after completion marker resumes without another POST or extending delivery interval', () => {
  const h = harness(), c = h.context; c.startContinuousEmail(); h.receipt('first'); c.emailPilotTick();
  h.finish(); h.crashNextMarker(); c.emailPilotTick();
  const completedMs = JSON.parse(h.data['LB_EMAIL_PUBLISHED_lb-123456789abc-first']).publishedMs;
  assert.ok(h.state().dispatchId); h.advance(60000); c.emailPilotTick();
  assert.equal(h.state().notBeforeMs, completedMs + 2 * 60 * 1000);
  assert.equal(h.state().dispatchId, undefined); assert.equal(h.posts, 1);
});

test('migration archives completed first pilot and excludes all earlier receipts; stop/start preserves cutoff', () => {
  const h = harness(), c = h.context;
  c.startEmailPilot(); h.receipt('pilot'); c.emailPilotTick(); h.finish(); c.emailPilotTick();
  assert.equal(h.state().active, false); const original = h.data.LB_EMAIL_PILOT;
  h.advance(60000); c.startContinuousEmail();
  assert.equal(h.data.LB_EMAIL_FIRST_PILOT, original); assert.equal(h.state().mode, 'continuous');
  c.emailPilotTick(); assert.equal(h.posts, 1); const cutoff = h.state().startMs;
  c.stopEmailProcessing(); assert.equal(h.timers, 0);
  h.advance(60000); c.startContinuousEmail();
  assert.equal(h.state().startMs, cutoff); assert.equal(h.timers, 1);
});

test('failure and ambiguous timeout pause further generation without clearing the reserved email', () => {
  for (const failure of ['failure', 'timeout']) {
    const h = harness(), c = h.context; c.startContinuousEmail(); h.receipt('first'); c.emailPilotTick();
    if (failure === 'failure') h.finish('failure'); else h.advance(31 * 60 * 1000);
    c.emailPilotTick(); assert.equal(h.state().active, false); assert.ok(h.state().dispatchId);
    assert.equal(h.timers, 0); c.startContinuousEmail(); c.emailPilotTick(); assert.equal(h.posts, 1);
  }
});

test('explicit rejected-email retry preserves original and dispatches one new attempt only', () => {
  const h = harness(), c = h.context;
  c.startContinuousEmail(); h.receipt('first'); h.advance(1000); c.emailPilotTick();
  const originalId = h.state().jobId, originalReceipt = h.data.LB_MSG_first;
  h.finish('failure'); c.emailPilotTick(); c.continueAfterRejectedBuild();
  const rejection = h.data['LB_EMAIL_REJECTED_' + originalId];
  assert.equal(c.retryLastRejectedEmail().status, 'retry_queued');
  const retryId = 'lb-123456789abc-retry101';
  assert.equal(c.retryLastRejectedEmail().status, 'retry_already_recorded');
  assert.equal(h.posts, 1);
  c.emailPilotTick(); c.emailPilotTick();
  assert.equal(h.posts, 2); assert.equal(h.payloads[1].inputs.email_job_id, retryId);
  assert.equal(h.payloads[1].inputs.prompt, JSON.parse(originalReceipt).job.prompt);
  assert.equal(h.data.LB_MSG_first, originalReceipt);
  assert.equal(h.data['LB_EMAIL_REJECTED_' + originalId], rejection);
});

test('rejected-email retry refuses altered prompt, lab mode and uncertain publication', () => {
  for (const problem of ['tamper', 'lab', 'no_rejection']) {
    const h = harness(), c = h.context;
    c.startContinuousEmail(); h.receipt('first'); h.advance(1000); c.emailPilotTick();
    h.finish('failure'); c.emailPilotTick(); c.continueAfterRejectedBuild();
    if (problem === 'tamper') {
      const receipt = JSON.parse(h.data.LB_MSG_first); receipt.job.prompt += ' changed';
      h.data.LB_MSG_first = JSON.stringify(receipt);
    } else if (problem === 'lab') h.data.LB_PROMPT_LAB = JSON.stringify({active:true});
    else delete h.data['LB_EMAIL_REJECTED_' + h.state().lastRejected.jobId];
    assert.equal(c.retryLastRejectedEmail().status, 'waiting_or_stopped');
    assert.equal(h.data.LB_MSG_retry101, undefined); assert.equal(h.posts, 1);
  }
});

test('continuous scheduler accepts an intake receipt from an unlisted sender in subject-only mode', () => {
  const h = harness(), c = h.context;
  const config = JSON.parse(h.data.LB_ACTIVE_CONFIG); config.allowAnySender = true; config.requireMarker = false;
  h.data.LB_ACTIVE_CONFIG = JSON.stringify(config);
  c.startContinuousEmail(); h.receipt('guest');
  const receipt = JSON.parse(h.data.LB_MSG_guest); receipt.job.sender = 'guest@another.example';
  h.data.LB_MSG_guest = JSON.stringify(receipt);
  c.emailPilotTick(); assert.equal(h.posts, 1); assert.equal(h.state().jobId, 'lb-123456789abc-guest');
});

const labInput = {requestId: '1'.repeat(32), title: 'Blue, slow', prompt: 'An ocean wave',
  requestContractSha256: hash(contractText),
  brief: 'Return one restState function. Use blue. Creative prompt: {{creative_prompt}}'};

test('lab submit saves one immutable experiment; lost browser reply never sends or creates a second one', () => {
  const h = harness(), c = h.context; c.startContinuousEmail(); h.advance(1);
  const first = c.submitLabExperiment(labInput);
  assert.equal(first.accepted, true); assert.equal(h.posts, 0);
  assert.equal(c.submitLabExperiment(labInput).experiment.id, first.experiment.id);
  const rows = Object.keys(h.data).filter(k => k.startsWith('LB_LAB_RECEIPT_'));
  assert.equal(rows.length, 1); assert.equal(JSON.parse(h.data.LB_PROMPT_LAB).active, true);
  assert.equal(c.submitLabExperiment({...labInput, prompt: 'Changed'}).reason, 'LB_AUTO_EXPERIMENT');
  assert.equal(c.submitLabExperiment({...labInput, requestId: '2'.repeat(32)}).reason, 'LB_AUTO_EXPERIMENT_PENDING');
});

test('lab holds email jobs, sends exact edited brief through same reservation, then resumes email after interval', () => {
  const h = harness(), c = h.context; c.startContinuousEmail(); h.receipt('email'); h.advance(2);
  const first = c.submitLabExperiment(labInput).experiment;
  c.emailPilotTick(); assert.equal(h.state().jobId, first.id);
  assert.equal(h.payloads[0].inputs.generation_brief, labInput.brief);
  assert.equal(h.state().briefSha256, hash('```text\n'+labInput.brief+'\n```\n'));
  assert.equal(c.resumeEmailFromLab().reason, 'LB_AUTO_EXPERIMENT_PENDING');
  h.finish(); c.emailPilotTick(); assert.equal(c.getPromptLab(false).experiments[0].status, 'published');
  h.advance(2*60*1000); c.emailPilotTick(); assert.equal(h.posts, 1); // Email is held in testing mode.
  assert.equal(c.resumeEmailFromLab().labActive, false);
  c.emailPilotTick(); assert.equal(h.posts, 2); assert.equal(h.state().jobId, 'lb-123456789abc-email');
  assert.equal(h.payloads[1].inputs.generation_brief, undefined);
});

test('lab preserves exact request/version history and keeps observations separate from installation claims', () => {
  const h = harness(), c = h.context; c.startContinuousEmail(); h.advance(1);
  const e = c.submitLabExperiment(labInput).experiment;
  const key = 'LB_LAB_RECEIPT_'+e.id, original = h.data[key];
  assert.equal(c.saveLabObservation(e.id, 'The light is too fast.').saved, true);
  assert.equal(h.data[key], original);
  const view = c.getPromptLab(false).experiments[0];
  assert.equal(view.prompt, labInput.prompt); assert.equal(view.brief, labInput.brief);
  assert.equal(view.note, 'The light is too fast.'); assert.equal(view.deviceConfirmed, false);
  for (const brief of ['Missing placeholder', '{{creative_prompt}} {{creative_prompt}}',
    '```text\n{{creative_prompt}}\n```', 'x'.repeat(4000)+'{{creative_prompt}}']) {
    assert.equal(c.submitLabExperiment({...labInput, requestId: '3'.repeat(32), brief}).reason, 'LB_AUTO_BRIEF');
  }
  assert.equal(h.posts, 0);
});

test('request snapshot is immutable, source-bound, and stale previews cannot be submitted', () => {
  const h = harness(), c = h.context; c.startContinuousEmail(); h.advance(1);
  const definition = c.getPromptLabWorkflow();
  assert.equal(definition.sha256, hash(contractText));
  assert.equal(c.submitLabExperiment({...labInput, requestContractSha256: '0'.repeat(64)}).reason,
    'LB_AUTO_REQUEST_CONTRACT');
  assert.equal(Object.keys(h.data).filter(k => k.startsWith('LB_LAB_RECEIPT_')).length, 0);
  const e = c.submitLabExperiment(labInput).experiment;
  assert.equal(e.sourceCommit, commit);
  assert.deepEqual(JSON.parse(JSON.stringify(e.requestContract)), JSON.parse(contractText));
  const state = h.state(); state.sourceCommit = 'b'.repeat(40); h.data.LB_EMAIL_PILOT = JSON.stringify(state);
  assert.equal(c.emailPilotTick().reason, 'LB_AUTO_REQUEST_CONTRACT');
  assert.equal(h.posts, 0);
  assert.equal(c.getPromptLab(false).experiments[0].sourceCommit, commit);
});

test('review exposes exact skipped/failure results and refuses another run or source', () => {
  const h = harness(), c = h.context; c.startContinuousEmail(); h.advance(1);
  const e = c.submitLabExperiment(labInput).experiment;
  assert.equal(c.getLabReview(e.id).steps.length, 0);
  c.emailPilotTick(); c.emailPilotTick(); h.finish('failure');
  const result = c.getLabReview(e.id);
  assert.equal(result.steps[0].conclusion, 'failure');
  assert.equal(result.steps[1].conclusion, 'skipped');
  const get = c.lbghGet_;
  c.lbghGet_ = (snapshot, path) => {
    const response = get(snapshot, path);
    if (path === '/actions/runs/101') response.head_sha = 'b'.repeat(40);
    return response;
  };
  assert.equal(c.getLabReview(e.id).reason, 'LB_AUTO_REVIEW');
  assert.equal(h.posts, 1);
});

test('explicit continuation archives a pre-publication code rejection and never regenerates that email', () => {
  const h = harness(), c = h.context; c.startContinuousEmail(); h.receipt('bad'); c.emailPilotTick();
  h.finish('failure'); c.emailPilotTick(); assert.equal(h.state().active, false);
  c.continueAfterRejectedBuild(); assert.equal(h.state().active, true);
  const rejected = JSON.parse(h.data['LB_EMAIL_REJECTED_lb-123456789abc-bad']);
  assert.equal(rejected.published, false); assert.equal(rejected.failedStep, 'Validate animation code boundary');
  c.emailPilotTick(); assert.equal(h.posts, 1); assert.equal(h.state().jobId, undefined);
});

test('continuation cannot release a failed publication or invent absence of publication', () => {
  const h = harness(), c = h.context; c.startContinuousEmail(); h.receipt('uncertain'); c.emailPilotTick();
  h.finish('failure'); c.emailPilotTick(); const get = c.lbghGet_;
  c.lbghGet_ = (snapshot,path) => {
    const data = get(snapshot,path);
    if (path.includes('/jobs?')) data.jobs[0].steps[1].conclusion = 'failure';
    return data;
  };
  assert.equal(c.continueAfterRejectedBuild().reason, 'LB_AUTO_PUBLICATION_UNCERTAIN');
  assert.equal(h.state().active, false); assert.ok(h.state().dispatchId);
  assert.equal(h.data['LB_EMAIL_REJECTED_lb-123456789abc-uncertain'], undefined);
  assert.equal(h.posts, 1);
});

function failed503(isLab = false) {
  const h = harness(), c = h.context;
  c.startContinuousEmail(); h.advance(1);
  if (isLab) c.submitLabExperiment(labInput); else h.receipt('first');
  h.advance(1000); c.emailPilotTick(); h.finish('failure'); c.emailPilotTick();
  const original = {...h.state()}, get = c.lbghGet_;
  const failure = {total_count: 1, jobs: [{id: 200, run_id: 101, name: 'email-to-panel', conclusion: 'failure', steps: [
    {name: 'Generate one new animation with Gemini', number: 6, conclusion: 'failure'},
    ...['Validate animation code boundary', 'Compile firmware and recovery',
      'Publish firmware for automatic installation', 'Record email publication'].map(name => ({name, conclusion: 'skipped'}))
  ]}]};
  c.lbghGet_ = (snapshot, path) => path.includes('/jobs?') ? JSON.parse(JSON.stringify(failure)) : get(snapshot, path);
  c.lbghStepLog_ = (snapshot, jobId, step, raw) => {
    assert.equal(jobId, 200); assert.equal(step, 6); assert.equal(raw, true);
    return '2026-11-26T22:00:00.0000000Z STOP: HTTP 503: High demand; no retry or paid fallback\n';
  };
  return {...h, context: c, original, failure, state: h.state, get posts() {return h.posts;}};
}

test('opening Lab discovers a completed failure even after timeout, exposing retry without another dispatch', () => {
  const h = harness(), c = h.context;
  c.startContinuousEmail(); h.receipt('first'); h.advance(1000); c.emailPilotTick();
  assert.equal(h.state().runId, undefined);
  h.finish('failure'); h.advance(31 * 60 * 1000);
  const get = c.lbghGet_, paths = [];
  c.lbghGet_ = (snapshot, path) => {paths.push(path); return get(snapshot, path);};
  const view = c.getPromptLab(false);
  assert.equal(view.processingActive, false);
  assert.equal(view.retryTarget.runId, '101');
  assert.equal(view.status, 'workflow_failure');
  assert.ok(paths.some(p => p.startsWith('/actions/runs?')));
  assert.equal(h.posts, 1);
});

test('one-click 503 retry preserves history, cutoff, spacing and settings, and duplicate clicks never create another attempt', () => {
  const h = failed503(), c = h.context, {jobId, runId} = h.original;
  const receipt = h.data.LB_MSG_first;
  const state = h.state(); state.notBeforeMs = Date.now() + 100000000000;
  h.data.LB_EMAIL_PILOT = JSON.stringify(state);
  assert.deepEqual(JSON.parse(JSON.stringify(c.getPromptLab(false).retryTarget)), {jobId, runId});
  const result = c.retryFailedGeneration(jobId, runId);
  assert.equal(result.status, 'retry_queued');
  assert.equal(h.state().startMs, h.original.startMs);
  assert.equal(h.state().notBeforeMs, state.notBeforeMs);
  assert.equal(h.data.LB_MSG_first, receipt);
  assert.equal(h.state().active, true); assert.equal(h.state().dispatchId, undefined);
  const rejected = JSON.parse(h.data['LB_EMAIL_REJECTED_' + jobId]);
  assert.equal(rejected.httpStatus, 503); assert.equal(rejected.published, false);
  assert.equal(c.retryFailedGeneration(jobId, runId).status, 'retry_already_queued');
  assert.equal(h.posts, 1);
  c.emailPilotTick(); assert.equal(h.posts, 1); // Preserve the existing delivery interval.
  h.advance(state.notBeforeMs - Date.parse('2026-11-26T22:00:00Z'));
  c.emailPilotTick(); c.emailPilotTick();
  assert.equal(h.posts, 2); assert.equal(h.payloads[1].inputs.prompt, JSON.parse(receipt).job.prompt);
  assert.equal(h.payloads[1].inputs.source_commit, commit);
  // A delayed click still refers to the original failure, even after this retry fails.
  c.emailPilotTick();
  assert.equal(c.retryFailedGeneration(jobId, runId).status, 'retry_already_queued');
  assert.equal(h.posts, 2);
});

test('503 retry deliberately refreshes source after a control-only deployment and keeps Lab inputs immutable', () => {
  for (const isLab of [false, true]) {
    const h = failed503(isLab), c = h.context, get = c.lbghGet_, next = 'b'.repeat(40);
    c.lbghGet_ = (snapshot, path) => path === '/commits/main' ? {sha: next} : get(snapshot, path);
    c.lbghCheckSource_ = (snapshot, target) => {assert.equal(target, next); return '7';};
    c.lbghCheckFile_ = (snapshot, path, target, expected) => {
      assert.equal(target, next);
      assert.equal(hash(readFileSync(join(__dirname, '../..', path))), expected);
    };
    const result = c.retryFailedGeneration(h.original.jobId, h.original.runId);
    assert.equal(result.status, 'retry_queued'); assert.equal(h.state().sourceCommit, next);
    if (isLab) {
      assert.equal(JSON.parse(h.data['LB_LAB_RECEIPT_' + h.original.jobId]).job.sourceCommit, commit);
      assert.equal(JSON.parse(h.data['LB_LAB_RECEIPT_' + result.jobId]).job.sourceCommit, next);
    }
  }
});

test('503 retry preserves the exact Lab brief and request snapshot and keeps normal emails held', () => {
  const h = failed503(true), c = h.context, {jobId, runId} = h.original;
  const receipt = h.data['LB_LAB_RECEIPT_' + jobId];
  const result = c.retryFailedGeneration(jobId, runId);
  assert.equal(result.status, 'retry_queued');
  assert.equal(h.data['LB_LAB_RECEIPT_' + jobId], receipt);
  const retry = JSON.parse(h.data['LB_LAB_RECEIPT_' + result.jobId]).job;
  assert.equal(retry.generationBrief, labInput.brief);
  assert.equal(retry.requestContractSha256, hash(contractText));
  assert.equal(JSON.parse(h.data.LB_PROMPT_LAB).active, true);
  h.receipt('email'); c.emailPilotTick();
  assert.equal(h.state().jobId, result.jobId);
  assert.equal(h.payloads[1].inputs.generation_brief, labInput.brief);
});

test('503 retry refuses wrong/stale targets, active jobs, non-503 logs, missing steps and uncertain publication without releasing state', () => {
  for (const problem of ['wrong_job', 'wrong_run', 'active', '429', 'candidate', 'missing_step', 'publication', 'prompt', 'settings']) {
    const h = failed503(), c = h.context;
    let {jobId, runId} = h.original;
    if (problem === 'wrong_job') jobId += 'x';
    if (problem === 'wrong_run') runId = '999';
    if (problem === 'active') {const state = h.state(); state.active = true; h.data.LB_EMAIL_PILOT = JSON.stringify(state);}
    if (problem === '429') c.lbghStepLog_ = () => 'STOP: HTTP 429: quota';
    if (problem === 'candidate') c.lbghStepLog_ = () => 'STOP: HTTP 503: busy\nLIGHTBOARD_CANDIDATE_BEGIN';
    if (problem === 'missing_step') h.failure.jobs[0].steps.pop();
    if (problem === 'publication') h.failure.jobs[0].steps[3].conclusion = 'failure';
    if (problem === 'prompt') {const r = JSON.parse(h.data.LB_MSG_first); r.job.prompt += ' changed'; h.data.LB_MSG_first = JSON.stringify(r);}
    if (problem === 'settings') {const get = c.lbghGet_; let reads = 0;
      c.lbghGet_ = (snapshot, path) => path.includes('/generationBrief.md?ref=') && ++reads === 2 ?
        {encoding: 'base64', content: Buffer.from('```text\nChanged {{creative_prompt}}\n```').toString('base64')} : get(snapshot, path);}
    const before = h.data.LB_EMAIL_PILOT;
    assert.equal(c.retryFailedGeneration(jobId, runId).status, 'waiting_or_stopped', problem);
    assert.equal(h.data.LB_EMAIL_PILOT, before, problem);
    assert.equal(h.data.LB_MSG_retry101, undefined, problem); assert.equal(h.posts, 1);
  }
});

test('503 retry checks original attempt after harmless GitHub reruns but refuses queued or running reruns', () => {
  for (const status of ['queued', 'in_progress', 'completed']) {
    const h = failed503(), c = h.context, get = c.lbghGet_;
    c.lbghGet_ = (snapshot, path) => {
      if (path === '/actions/runs/101/jobs?per_page=100') return {total_count: 1,
        jobs: [{run_id: 101, name: 'email-to-panel', conclusion: 'skipped', steps: []}]};
      const value = get(snapshot, path);
      return path === '/actions/runs/101' ? {...value, run_attempt: 2, status, conclusion: status === 'completed' ? 'skipped' : null} : value;
    };
    const result = c.retryFailedGeneration(h.original.jobId, h.original.runId);
    assert.equal(result.status, status === 'completed' ? 'retry_queued' : 'waiting_or_stopped');
    if (status !== 'completed') {assert.equal(result.reason, 'LB_AUTO_RETRY_RUN_ACTIVE'); assert.ok(h.state().dispatchId);}
    assert.equal(h.posts, 1);
  }
});

test('503 recovery resumes after interruption at each durable write without losing the held job or duplicating a retry', () => {
  for (const keyPart of ['LB_503_RETRY_', 'LB_EMAIL_REJECTED_', 'LB_MSG_retry', 'LB_EMAIL_PILOT']) {
    const h = failed503(), c = h.context, set = c.lbSet;
    let crash = true;
    c.lbSet = (store, snapshot, key, value) => {
      set(store, snapshot, key, value);
      if (crash && key.startsWith(keyPart)) {crash = false; throw new Error('lost reply');}
    };
    c.retryFailedGeneration(h.original.jobId, h.original.runId);
    assert.match(c.retryFailedGeneration(h.original.jobId, h.original.runId).status, /^retry_(?:queued|already_queued)$/);
    assert.equal(h.state().active, true); assert.equal(h.state().dispatchId, undefined);
    assert.equal(Object.keys(h.data).filter(k => k === 'LB_MSG_retry101').length, 1);
    c.emailPilotTick(); c.emailPilotTick(); assert.equal(h.posts, 2);
  }
});
