import test from 'node:test';
import assert from 'node:assert/strict';
import { isBlockedShortcut, sanitizeExternalUrl } from './contentProtection';

const baseKey = {
  ctrlKey: false,
  metaKey: false,
  shiftKey: false,
  altKey: false,
};

test('isBlockedShortcut blocks DevTools, Inspect, View Source, Save, Print, and PrintScreen', () => {
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'F12', code: 'F12' }), true);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'PrintScreen', code: 'PrintScreen' }), true);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'I', ctrlKey: true, shiftKey: true }), true);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'i', metaKey: true, altKey: true }), true);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'J', ctrlKey: true, shiftKey: true }), true);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'C', ctrlKey: true, shiftKey: true }), true);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'u', ctrlKey: true }), true);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'u', metaKey: true, altKey: true }), true);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 's', ctrlKey: true }), true);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 's', metaKey: true }), true);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'p', ctrlKey: true }), true);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'p', metaKey: true }), true);
});

test('isBlockedShortcut allows normal keyboard accessibility and navigation keys', () => {
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'Escape' }), false);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'ArrowRight' }), false);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'ArrowLeft' }), false);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'Tab' }), false);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'Enter' }), false);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 'i' }), false);
  assert.equal(isBlockedShortcut({ ...baseKey, key: 's' }), false);
});

test('sanitizeExternalUrl permits allowlisted schemes and blocks unsafe URLs', () => {
  assert.equal(
    sanitizeExternalUrl('https://maps.app.goo.gl/78vXg2XrmdCqUQEa7'),
    'https://maps.app.goo.gl/78vXg2XrmdCqUQEa7',
  );
  assert.equal(sanitizeExternalUrl('tel:+918787202588', ['tel:']), 'tel:+918787202588');
  assert.equal(sanitizeExternalUrl('javascript:alert(1)'), '#');
  assert.equal(sanitizeExternalUrl('data:text/html,<script>alert(1)</script>'), '#');
  assert.equal(sanitizeExternalUrl('http://insecure.example.com'), '#');
  assert.equal(sanitizeExternalUrl(''), '#');
});
