// eslint-disable-next-line no-restricted-imports
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { emojiFavicon, faviconPageTitle } from '../src/utils/emoji-favicon.ts';

test('uses the entire leading emoji grapheme in the favicon', () => {
  for (const emoji of ['✅', '👩🏽‍💻', '🇫🇷', '1️⃣', '#️⃣']) {
    const favicon = emojiFavicon(`${emoji} Dashboard`);
    assert.ok(favicon);
    assert.ok(decodeURIComponent(favicon).includes(`>${emoji}</text>`));
  }
});

test('does not use later emoji, plain digits, or text as a favicon', () => {
  for (const name of ['', 'Dashboard ✅', '1 Dashboard', '# Dashboard', ' ✅ Dashboard']) {
    assert.equal(emojiFavicon(name), undefined);
  }

  assert.equal(emojiFavicon(undefined), undefined);
});

test('omits only the favicon emoji from the page title', () => {
  assert.equal(faviconPageTitle('👩🏽‍💻 Development 🛠️'), 'Development 🛠️');
  assert.equal(faviconPageTitle('🇫🇷 France'), 'France');
  assert.equal(faviconPageTitle('1️⃣ Tasks'), 'Tasks');
  assert.equal(faviconPageTitle('Tasks ✅'), 'Tasks ✅');
  assert.equal(faviconPageTitle(' ✅ Tasks'), ' ✅ Tasks');
  assert.equal(faviconPageTitle('✅'), 'Dashboard');
  assert.equal(faviconPageTitle(undefined), 'Dashboard');
});
