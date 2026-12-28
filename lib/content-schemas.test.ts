import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { test } from 'node:test';

import { findContentError, isContentFile, type ContentFile } from './content-schemas.ts';

const readContent = async (file: ContentFile) => {
  const raw = await fs.readFile(new URL(`../data/${file}.json`, import.meta.url), 'utf8');
  return JSON.parse(raw) as Record<string, unknown>;
};

const FILES: ContentFile[] = ['home', 'about', 'skills', 'career', 'projects', 'contact', 'seo'];

for (const file of FILES) {
  test(`accepts the ${file} content from the repo`, async () => {
    assert.equal(findContentError(file, await readContent(file)), null);
  });
}

test('accepts optional fields that the dashboard sends as null', async () => {
  const projects = await readContent('projects');
  const career = await readContent('career');
  const about = await readContent('about');
  const project = { title: 'A', description: 'B', tags: [], link: null, isLive: false };
  const job = {
    period: '2026',
    role: 'A',
    company: 'B',
    companyUrl: null,
    description: 'C',
    isActive: true,
  };
  const languages = {
    label: 'Languages',
    iconId: 'mdi:translate',
    items: [{ label: 'Polish', iconId: 'mdi:flag', level: null }],
  };

  assert.equal(findContentError('projects', { ...projects, items: [project] }), null);
  assert.equal(findContentError('career', { ...career, timeline: [job] }), null);
  assert.equal(findContentError('about', { ...about, languages }), null);
});

test('rejects content that would break a page and names the field', async () => {
  const home = await readContent('home');
  const contact = await readContent('contact');
  const badEmail = { label: 'Email', iconId: 'mdi:email', base64: 'not base64!' };

  assert.match(findContentError('home', {}) ?? '', /^intro: /);
  assert.match(findContentError('home', { ...home, name: ' ' }) ?? '', /^name: /);
  assert.match(findContentError('home', { ...home, roles: 'Developer' }) ?? '', /^roles: /);
  assert.match(findContentError('contact', { ...contact, email: badEmail }) ?? '', /^email.base64/);
  assert.notEqual(findContentError('home', []), null);
});

test('knows only the content files', () => {
  assert.equal(isContentFile('home'), true);
  assert.equal(isContentFile('toString'), false);
});
