import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { test } from 'node:test';
import { worshipBackgrounds } from './backgrounds.mjs';
import { presets } from './core.mjs';

test('bundled backgrounds exist and resolve beneath the GitHub Pages project path', async () => {
  assert.equal(worshipBackgrounds.filter(item => item.type === 'gif').length, 9);
  assert.equal(new Set(worshipBackgrounds.map(item => item.id)).size, worshipBackgrounds.length);
  for (const item of worshipBackgrounds) {
    assert.ok(item.name && item.category && item.tags.length);
    assert.equal(presets[item.id].image, item.image);
    assert.ok(item.image.startsWith('./') && !item.image.includes('..'));
    const file = await readFile(new URL(item.image, import.meta.url));
    assert.ok(file.length > 0);
    assert.equal(new URL(item.image, 'https://example.github.io/lingkod-presenterv2/').pathname,
      '/lingkod-presenterv2/' + item.image.slice(2));
    if (item.type === 'gif') {
      assert.match(file.subarray(0, 6).toString(), /^GIF8[79]a$/);
      assert.ok(item.thumbnail, 'Animated entries need a static picker preview');
      await readFile(new URL(item.thumbnail, import.meta.url));
    }
  }
  assert.equal(presets['advent-event-poster'].fit, 'contain');
  assert.equal(presets['advent-blank-screen'].type, 'image');
});

test('Windows server serves the repository root and nested media with correct MIME types', async t => {
  const child = spawn(process.execPath, ['serve.mjs'], {
    cwd: new URL('./', import.meta.url), env: { ...process.env, LINGKOD_PORT: '0' },
    stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true,
  });
  t.after(async () => { child.kill(); await once(child, 'exit'); });
  let output = '';
  const origin = await new Promise((resolve, reject) => {
    child.once('error', reject);
    child.stderr.on('data', data => reject(new Error(String(data))));
    child.stdout.on('data', data => {
      output += data;
      const match = /http:\/\/127\.0\.0\.1:\d+/.exec(output);
      if (match) resolve(match[0]);
    });
  });
  const page = await fetch(origin);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /Song Presenter/);
  const poster = await fetch(origin + worshipBackgrounds[0].image.slice(1));
  assert.equal(poster.status, 200);
  assert.equal(poster.headers.get('content-type'), 'image/jpeg');
  assert.equal(Number(poster.headers.get('content-length')), 83241);
  for (const path of new Set(worshipBackgrounds.flatMap(item => [item.image, item.thumbnail].filter(Boolean)))) {
    const media = await fetch(origin + path.slice(1));
    assert.equal(media.status, 200, path);
    const expectedType = path.endsWith('.gif') ? 'image/gif' : path.endsWith('.png') ? 'image/png' : 'image/jpeg';
    assert.equal(media.headers.get('content-type'), expectedType, path);
    assert.ok((await media.arrayBuffer()).byteLength > 0);
  }
  const head = await fetch(origin + worshipBackgrounds[0].image.slice(1), { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal((await head.arrayBuffer()).byteLength, 0);
  assert.equal((await fetch(origin + '/assets/%2e%2e%5c%2e%2e%5cREADME.md')).status, 404);
  assert.equal((await fetch(origin + '/.git/config')).status, 404);
  assert.equal((await fetch(origin + '/assets/backgrounds/missing.gif')).status, 404);
});
