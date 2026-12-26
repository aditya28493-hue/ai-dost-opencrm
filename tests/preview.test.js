import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
test('offline preview bundles locally, has valid syntax, and enforces matching CSP hashes',()=>{
 const dir=mkdtempSync(join(tmpdir(),'opencrm-preview-'));
 try{
  const path=join(dir,'preview.html');
  execFileSync(process.execPath,['scripts/build-preview.mjs',path]);
  const html=readFileSync(path,'utf8');
  const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const css=html.match(/<style>([\s\S]*?)<\/style>/)[1];
  new Script(js);
  for(const x of [js,css]) assert.ok(html.includes("'sha256-"+createHash('sha256').update(x).digest('base64')+"'"));
  assert.ok(html.includes("connect-src 'none'"));
  assert.ok(js.includes('aidost-opencrm-portable-v1'));
  assert.ok(!html.includes('src="src/app.js"'));
 }finally{rmSync(dir,{recursive:true,force:true});}
});
