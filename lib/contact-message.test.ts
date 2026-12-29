import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parseContactMessage } from './contact-message.ts';
import { MAX_MESSAGE_LENGTH } from './contact.ts';

const VALID = { name: ' Jan ', email: 'jan@example.com', subject: 'Hi', message: 'Hello' };

test('accepts a correct message and trims it', () => {
  assert.equal(parseContactMessage(VALID)?.name, 'Jan');
});

test('rejects missing, wrong and too long fields', () => {
  assert.equal(parseContactMessage(null), null);
  assert.equal(parseContactMessage({}), null);
  assert.equal(parseContactMessage({ ...VALID, name: ['Jan'] }), null);
  assert.equal(parseContactMessage({ ...VALID, subject: '   ' }), null);
  assert.equal(parseContactMessage({ ...VALID, email: 'not an email' }), null);
  const message = 'a'.repeat(MAX_MESSAGE_LENGTH + 1);
  assert.equal(parseContactMessage({ ...VALID, message }), null);
});
