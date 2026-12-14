import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getCountdownParts,
  resolveInitialLang,
  translate,
  wrapGalleryIndex,
} from './weddingLogic';
import { CELEBRATION_EVENT, WEDDING_CONFIG } from '../data/weddingData';

test('getCountdownParts computes padded time units and progress ratios', () => {
  const target = '2026-12-28T19:00:00+05:30';
  const targetMs = new Date(target).getTime();
  // 2 days, 6 hours, 30 minutes, 15 seconds before target
  const now = targetMs - ((2 * 86400 + 6 * 3600 + 30 * 60 + 15) * 1000);
  const parts = getCountdownParts(target, now);

  assert.equal(parts.days, '02');
  assert.equal(parts.hours, '06');
  assert.equal(parts.minutes, '30');
  assert.equal(parts.seconds, '15');
  assert.equal(parts.isComplete, false);
  assert.equal(parts.progress.h, 0.25);
  assert.equal(parts.progress.m, 0.5);
  assert.equal(parts.progress.s, 0.25);
});

test('getCountdownParts clamps past dates to zero and sets isComplete', () => {
  const target = '2026-12-28T19:00:00+05:30';
  const after = new Date('2026-12-29T00:00:00+05:30').getTime();
  const parts = getCountdownParts(target, after);

  assert.equal(parts.days, '00');
  assert.equal(parts.hours, '00');
  assert.equal(parts.minutes, '00');
  assert.equal(parts.seconds, '00');
  assert.equal(parts.isComplete, true);
});

test('wrapGalleryIndex wraps cleanly forwards and backwards', () => {
  assert.equal(wrapGalleryIndex(0, -1, 6), 5);
  assert.equal(wrapGalleryIndex(5, 1, 6), 0);
  assert.equal(wrapGalleryIndex(2, 1, 6), 3);
  assert.equal(wrapGalleryIndex(0, 1, 0), 0);
});

test('resolveInitialLang prefers stored preference then falls back to browser locale', () => {
  assert.equal(resolveInitialLang('hi', ['en-US']), 'hi');
  assert.equal(resolveInitialLang('en', ['hi-IN']), 'en');
  assert.equal(resolveInitialLang(null, ['hi-IN']), 'hi');
  assert.equal(resolveInitialLang(null, ['en-US']), 'en');
});

test('translate returns English verbatim and Hindi localized string when available', () => {
  assert.equal(translate('Dhanyavaad', 'en'), 'Dhanyavaad');
  assert.equal(translate('Dhanyavaad', 'hi'), 'धन्यवाद');
  assert.equal(translate('Our Story', 'hi'), 'हमारी कहानी');
  assert.equal(translate('Bhupesh & Seema', 'hi'), 'भूपेश & सीमा');
  assert.equal(
    translate(WEDDING_CONFIG.groomFullName, 'hi'),
    'आयुष्मान भुपेश नैण'
  );
  assert.equal(
    translate(WEDDING_CONFIG.brideFullName, 'hi'),
    'आयुष्मति सीमा खावा'
  );
  assert.equal(
    translate(WEDDING_CONFIG.brideParents, 'hi'),
    '(सुपुत्री श्रीमती रामप्यारी खावा एवं श्री भगवान राम खावा)'
  );
  assert.equal(
    translate(WEDDING_CONFIG.groomParents, 'hi'),
    '(सुपुत्र श्रीमती तारावती एवं स्वर्गीय श्री डॉ. मामराज नैण)'
  );
  assert.notEqual(translate(WEDDING_CONFIG.hostName, 'hi'), WEDDING_CONFIG.hostName);
  assert.notEqual(
    translate(CELEBRATION_EVENT.venueName.toUpperCase(), 'hi'),
    CELEBRATION_EVENT.venueName.toUpperCase()
  );
  assert.notEqual(translate(CELEBRATION_EVENT.address, 'hi'), CELEBRATION_EVENT.address);
  assert.notEqual(translate(CELEBRATION_EVENT.directions, 'hi'), CELEBRATION_EVENT.directions);
});
