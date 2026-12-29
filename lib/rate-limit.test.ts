import assert from 'node:assert/strict';
import { test } from 'node:test';

import { createRateLimiter } from './rate-limit.ts';

test('blocks a key after the limit and lets it through in the next window', () => {
  const isAllowed = createRateLimiter({ limit: 2, windowMs: 1000 });

  assert.equal(isAllowed('a', 0), true);
  assert.equal(isAllowed('a', 500), true);
  assert.equal(isAllowed('a', 999), false);
  assert.equal(isAllowed('b', 999), true);
  assert.equal(isAllowed('a', 1000), true);
});
