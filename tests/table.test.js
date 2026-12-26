import test from 'node:test';
import assert from 'node:assert/strict';
import {renderTable} from '../src/table.js';
import {translate} from '../src/i18n.js';
class FakeNode {
 constructor(tag,text=''){this.tag=tag;this.textContent=text;this.children=[];}
 append(...nodes){this.children.push(...nodes);}
}
const doc={createElement:tag=>new FakeNode(tag),createTextNode:text=>new FakeNode('#text',text),defaultView:{Node:FakeNode}};
test('lead and attendance tables render translated column headings without shadowing translator',()=>{
 for(const labels of [['Lead','Stage','Deal value','Follow-up','Action'],['Team member','Role','Attendance','Action']]) {
  const wrapper=renderTable(labels,[labels.map(()=> 'Demo')],key=>translate('hi',key),doc);
  const [head,body]=wrapper.children[0].children;
  assert.deepEqual(head.children[0].children.map(th=>th.textContent),labels.map(key=>translate('hi',key)));
  assert.ok(head.children[0].children.every(th=>th.scope==='col'));
  assert.equal(body.children[0].children.length,labels.length);
 }
});
test('table retains action nodes and renders user-provided markup as text',()=>{
 const action=new FakeNode('button','Edit');
 const wrapper=renderTable(['Lead','Action'],[['<img src=x>',action]],x=>x,doc);
 const cells=wrapper.children[0].children[1].children[0].children;
 assert.equal(cells[0].children[0].tag,'#text');
 assert.equal(cells[0].children[0].textContent,'<img src=x>');
 assert.equal(cells[1].children[0],action);
});
