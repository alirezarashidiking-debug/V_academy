'use strict';const test=require('node:test');const assert=require('node:assert/strict');const {recommend}=require('../src/learning');
test('recommends next incomplete lesson',()=>{const r=recommend([{lesson_slug:'a',completed:true,attempts:1}],[{slug:'a',title:'A'},{slug:'b',title:'B'}]);assert.equal(r.lesson.slug,'b');assert.equal(r.action,'continue');});
test('recommends review when attempts indicate friction',()=>{const r=recommend([{lesson_slug:'a',completed:true,attempts:4}],[{slug:'a',title:'A'},{slug:'b',title:'B'}]);assert.equal(r.action,'review-and-continue');assert.equal(r.signals.reviewSlug,'a');});
test('returns review when course complete',()=>{const r=recommend([{lesson_slug:'a',completed:true}],[{slug:'a',title:'A'}]);assert.equal(r.lesson,null);assert.equal(r.action,'review');});
test('empty data returns no invented lesson',()=>{const r=recommend([],[]);assert.equal(r.lesson,null);});
