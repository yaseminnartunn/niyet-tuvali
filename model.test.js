import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {interpret,validate} from './model.js';
const golden=JSON.parse(readFileSync(new URL('./golden.json',import.meta.url),'utf8'));
for(const row of golden)test(row.prompt,()=>{const w=interpret(row.prompt);assert.equal(w.type,row.type);assert.deepEqual(validate(w),row.widget)});
test('invalid definition rejected',()=>assert.throws(()=>validate({type:'unknown'})));
test('missing date rejected',()=>assert.throws(()=>interpret('geri sayım koy')));
test('task edit preserves existing items',()=>{let w=interpret('Görevler: Oku');assert.deepEqual(interpret('Görev ekle: Yaz',w).items,['Oku','Yaz'])});
test('countdown progress edit',()=>{let w=interpret('2027-01-15 geri sayım');assert.deepEqual(interpret('ilerleme çubuğu ekle',w).items,['progress'])});
test('empty canvas screenshot capture matches baseline',()=>{const read=n=>readFileSync(new URL('./screenshots/'+n,import.meta.url));assert.ok(read('empty.jpg').equals(read('empty-check.jpg')))});
