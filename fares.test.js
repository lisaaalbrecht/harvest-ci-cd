import assert from 'node:assert/strict';
import { test } from 'node:test';
import { euros, fare } from './fares.js';

test('an adult pays the base fare plus each zone', () => {
  assert.equal(fare(1, 'adult'), 200);
  assert.equal(fare(3, 'adult'), 360);
});

test('a child pays half and a senior 30 percent less', () => {
  assert.equal(fare(1, 'child'), 100);
  assert.equal(fare(1, 'senior'), 140);
});

test('a journey has at least one whole zone', () => {
  assert.throws(() => fare(0, 'adult'), RangeError);
  assert.throws(() => fare(1.5, 'adult'), RangeError);
});

test('the site shows euros with a comma', () => {
  assert.equal(euros(280), '€ 2,80');
});
