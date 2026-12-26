import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {translate,normalizeLanguage,hindi} from '../src/i18n.js';
test('English and Hindi use the correct label',()=>{
 assert.equal(translate('en','New lead'),'New lead');
 assert.equal(translate('hi','New lead'),'नई लीड');
 assert.equal(translate('hi','Won'),'सफल');
});
test('language preferences reject unsupported input; fallback preserves unknown keys',()=>{
 assert.equal(normalizeLanguage('hi'),'hi');
 assert.equal(normalizeLanguage('en'),'en');
 assert.equal(normalizeLanguage(null),'en');
 assert.equal(normalizeLanguage('fr'),'en');
 assert.equal(translate('hi','custom'),'custom');
 assert.equal(translate('hi','toString'),'toString');
});
test('all static UI translation keys have Hindi entries',()=>{
 const src=readFileSync(new URL('../index.html',import.meta.url),'utf8');
 const keys=[...src.matchAll(/data-i18n="([^"]+)"/g)].map(x=>x[1].replaceAll('&amp;','&'));
 for(const key of keys)assert.ok(Object.hasOwn(hindi,key),key);
});
