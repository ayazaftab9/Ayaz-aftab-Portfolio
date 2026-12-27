import {test} from 'node:test';import assert from 'node:assert/strict';import {classifyMotion} from './motion-tier.mjs';
test('full at consistent 60 Hz or 120 Hz',()=>{assert.equal(classifyMotion(Array(18).fill(16.7)),'full');assert.equal(classifyMotion(Array(18).fill(8.3)),'full')});
test('30 and 40 fps simplify',()=>{assert.equal(classifyMotion(Array(18).fill(33.3)),'light');assert.equal(classifyMotion(Array(18).fill(25)),'light')});
test('missed frames and invalid samples',()=>{assert.equal(classifyMotion([...Array(12).fill(16.7),...Array(6).fill(40)]),'light');assert.equal(classifyMotion([NaN,...Array(5).fill(16.7)]),'light')});
test('reduced motion and save data',()=>{assert.equal(classifyMotion(Array(18).fill(16.7),true),'reduced');assert.equal(classifyMotion(Array(18).fill(16.7),false,true),'light')});
