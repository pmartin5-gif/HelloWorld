'use strict';
// Offline UI behavior: no browser, account, model, compiler or device requests.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {execFileSync} = require('node:child_process');
const vm = require('node:vm');
const root = join(__dirname, '..');
const html = readFileSync(join(root, 'email/PromptLabPage.html'), 'utf8');
const contract = JSON.parse(readFileSync(join(root, 'cloud/gemini-request.json'), 'utf8'));
function ui() {
  const elements = new Map();
  const storage = new Map();
  const sourceLinks = [{dataset: {source: 'cloud/scene.py'}}];
  for (const [, id] of html.matchAll(/id="([^"]+)"/g)) elements.set(id, {
    value: '', textContent: '', style: {}, disabled: false,
    classList: {toggle(name, on) {this[name] = on;}}, addEventListener() {}, replaceChildren() {}, append() {}
  });
  const context = vm.createContext({window: {}, TextEncoder, console,
    document: {getElementById: id => elements.get(id), querySelectorAll: () => sourceLinks,
      createElement: () => ({append() {}})},
    localStorage: {setItem: (k,v) => storage.set(k,v), getItem: k => storage.get(k)||null}, setInterval() {}});
  vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1], context);
  context.fixtureContract = contract;
  vm.runInContext(`workflow={contract:fixtureContract,sourceCommit:'${'a'.repeat(40)}'};
    data={sourceCommit:workflow.sourceCommit,processingActive:true,experiments:[]};`, context);
  return {elements, context, storage, sourceLinks, run: code => vm.runInContext(code, context)};
}
test('review links follow the layout saved with each experiment and preserve older commit links', () => {
  const h = ui(), commit = 'a'.repeat(40);
  h.run('showReview()');
  assert.equal(h.sourceLinks[0].href,
    'https://github.com/pmartin5-gif/HelloWorld/blob/'+commit+'/LightBoard_Prompter/cloud/scene.py');
  h.run(`data.experiments=[{id:'old',sourceCommit:workflow.sourceCommit,brief:'{{creative_prompt}}',prompt:'Blue'}];
    selectedId='old'; showReview();`);
  assert.equal(h.sourceLinks[0].href,
    'https://github.com/pmartin5-gif/HelloWorld/blob/'+commit+'/Week-8/LightBoard_Prompter/cloud/scene.py');
  h.run("data.experiments[0].projectPath='LightBoard_Prompter'; showReview();");
  assert.equal(h.sourceLinks[0].href,
    'https://github.com/pmartin5-gif/HelloWorld/blob/'+commit+'/LightBoard_Prompter/cloud/scene.py');
});
test('full UI request matches the Python client and preserves literal replacement characters', () => {
  const h = ui(), prompt = 'Blue ♥ $& $$ $` {{creative_prompt}}';
  h.elements.get('brief').value = ' Draw blue.\r\nCreative prompt: {{creative_prompt}} ';
  h.elements.get('prompt').value = ' '+prompt+' ';
  h.run('showRequest()');
  const request = JSON.parse(h.elements.get('request').textContent);
  const text = 'Draw blue.\nCreative prompt: '+prompt;
  const actual = JSON.parse(execFileSync('python3', ['-c',
    'import sys,json,generate_candidate; print(json.dumps(generate_candidate.request_spec(sys.stdin.read())))'],
    {cwd: root, input: text, encoding: 'utf8'}));
  assert.deepEqual(request, actual);
  assert.equal(h.elements.get('send').disabled, false);
});
test('editing a selected experiment changes only its draft, and missing historical definitions stay unknown', () => {
  const h = ui();
  h.run(`data.experiments=[{id:'one',prompt:'Original',brief:'Draw {{creative_prompt}}',
    requestContract:fixtureContract,sourceCommit:workflow.sourceCommit}]; selectedId='one'; showReview();`);
  const saved = h.elements.get('savedRequest').textContent;
  h.elements.get('brief').value = 'Different {{creative_prompt}}';
  h.elements.get('prompt').value = 'Edited';
  h.run('showRequest(); showReview()');
  assert.equal(h.elements.get('savedRequest').textContent, saved);
  assert.notEqual(h.elements.get('request').textContent, saved);
  h.run('delete data.experiments[0].requestContract; showReview()');
  assert.match(h.elements.get('savedRequest').textContent, /historical request is unavailable/);
  h.run('workflow=null; showRequest()');
  assert.equal(h.elements.get('send').disabled, true);
});
test('initial contract loading preserves a previously saved draft', async () => {
  const h = ui();
  h.storage.set('lightboard-lab-draft', JSON.stringify({title:'Saved',prompt:'My blue wave',brief:'Draw {{creative_prompt}}'}));
  await h.run(`workflow=null;
    rpc=async name=>name==='getPromptLabWorkflow'?{contract:fixtureContract,sourceCommit:data.sourceCommit,sha256:'fixture'}:
      {...data,defaultBrief:'Default {{creative_prompt}}'};
    refresh(true);`);
  assert.equal(h.elements.get('prompt').value, 'My blue wave');
  assert.equal(h.elements.get('brief').value, 'Draw {{creative_prompt}}');
  assert.equal(JSON.parse(h.storage.get('lightboard-lab-draft')).title, 'Saved');
});
test('new experiments use standing instructions after viewing historical instructions', () => {
  const h = ui();
  h.run(`defaultBrief='Current technical requirements {{creative_prompt}}';
    data.experiments=[{id:'old',title:'Earlier experiment',prompt:'Autumn',
      status:'published',createdAt:'2026-11-29T19:00:00Z',
      brief:'Earlier artistic directions {{creative_prompt}}',requestContract:fixtureContract,
      sourceCommit:workflow.sourceCommit}];
    selectExperiment(data.experiments[0]);`);
  h.elements.get('new').onclick();
  assert.equal(h.elements.get('brief').value, 'Current technical requirements {{creative_prompt}}');
  assert.equal(h.elements.get('prompt').value, '');
  assert.equal(h.elements.get('title').value, '');
  assert.equal(h.run('data.experiments[0].brief'), 'Earlier artistic directions {{creative_prompt}}');
  assert.equal(JSON.parse(h.storage.get('lightboard-lab-draft')).brief,
    'Current technical requirements {{creative_prompt}}');
});

test('503 retry stays visible but disabled for queued work and binds one click to the displayed failure', async () => {
  const h = ui();
  h.run('updateControls()');
  assert.equal(h.elements.get('retry503').disabled, true);
  const calls = [];
  let finish;
  h.context.retryRpc = (name, ...args) => {calls.push([name, ...args]); return new Promise(resolve => {finish = resolve;});};
  h.run(`data.retryTarget={jobId:'failed-email',runId:'101'};
    rpc=retryRpc;refresh=async()=>{data.retryTarget=null;updateControls();};updateControls();`);
  assert.equal(h.elements.get('retry503').disabled, false);
  const pending = h.elements.get('retry503').onclick();
  await h.elements.get('retry503').onclick();
  assert.equal(calls.length, 1);
  assert.deepEqual(calls[0], ['retryFailedGeneration', 'failed-email', '101']);
  assert.equal(h.elements.get('retry503').disabled, true);
  finish({status:'retry_queued'}); await pending;
  assert.match(h.elements.get('status').textContent, /One retry is queued/);
  assert.equal(h.elements.get('retry503').disabled, true);
});

test('503 retry reports a held or busy result without claiming that an attempt was queued', async () => {
  for (const result of [{status:'busy'}, {status:'waiting_or_stopped',reason:'LB_AUTO_RETRY_RUN_ACTIVE'}]) {
    const h = ui();
    h.context.result = result;
    await h.run(`data.retryTarget={jobId:'failed-email',runId:'101'};
      rpc=async()=>{if(result.reason)throw new Error(errors[result.reason]);return result;};
      refresh=async()=>{};$('retry503').onclick();`);
    assert.doesNotMatch(h.elements.get('status').textContent, /^One retry is queued/);
    assert.equal(h.elements.get('status').classList.error, true);
  }
});

test('periodic refresh preserves retry errors and queued acknowledgments until a new job starts', async () => {
  const h=ui();
  await h.run(`rpc=async()=>data;data.activeJobId='old';data.processingActive=false;
    retryNotice={jobId:'old',message:'GitHub connection failed. Try again.',failed:true};refresh();`);
  assert.match(h.elements.get('status').textContent,/GitHub connection failed/);
  await h.run(`data.activeJobId=null;data.processingActive=true;data.status='retry_queued';
    retryNotice={jobId:'old',message:'One retry is queued.',failed:false};refresh();`);
  assert.equal(h.elements.get('status').textContent,'One retry is queued.');
  await h.run(`data.status='building_and_publishing';data.activeJobId='new';data.activeRunUrl='https://example.test/run';refresh();`);
  assert.match(h.elements.get('status').textContent,/queued or running/);
  assert.equal(h.run('retryNotice'),null);
});
