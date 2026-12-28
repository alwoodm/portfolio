import assert from 'node:assert/strict';
import { test } from 'node:test';

import { getArticle } from './article.ts';

test('uses "an" before a vowel sound', () => {
  assert.equal(getArticle('Aspiring Programmer'), 'an');
  assert.equal(getArticle('engineer'), 'an');
  assert.equal(getArticle(' AI Enthusiast'), 'an');
});

test('uses "a" before other sounds', () => {
  assert.equal(getArticle('Software Engineer'), 'a');
  assert.equal(getArticle('UI Engineer'), 'a');
  assert.equal(getArticle(''), 'a');
});
