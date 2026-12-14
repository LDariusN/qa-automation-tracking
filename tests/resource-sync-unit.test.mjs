import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const source = fs.readFileSync(new URL('../resource-sync.js', import.meta.url), 'utf8');
const window = {};
vm.runInNewContext(source, { window, URL, Set, String, Array, Math, Date, Promise });
const sync = window.QAResourceSync;

test('normalizeIds trims, stringifies, removes empty values and deduplicates', () => {
  assert.deepEqual(Array.from(sync.normalizeIds([' a ', '', null, undefined, 'a', 0, 7, '  b '])), ['a', '0', '7', 'b']);
});

test('normalizeIds safely handles non-array input', () => {
  assert.deepEqual(Array.from(sync.normalizeIds(null)), []);
  assert.deepEqual(Array.from(sync.normalizeIds('lesson-1')), []);
});

test('parseRepo accepts owner/repository shorthand and .git suffix', () => {
  assert.equal(sync.parseRepo('octocat/hello-world'), 'octocat/hello-world');
  assert.equal(sync.parseRepo('octocat/hello-world.git'), 'octocat/hello-world');
  assert.equal(sync.parseRepo('  octocat/hello-world  '), 'octocat/hello-world');
});

test('parseRepo accepts HTTPS and HTTP GitHub repository URLs', () => {
  assert.equal(sync.parseRepo('https://github.com/octocat/hello-world'), 'octocat/hello-world');
  assert.equal(sync.parseRepo('https://github.com/octocat/hello-world.git'), 'octocat/hello-world');
  assert.equal(sync.parseRepo('http://github.com/octocat/hello-world'), 'octocat/hello-world');
});

test('parseRepo rejects non-GitHub hosts, extra path segments and malformed input', () => {
  for (const value of [
    '', null, 'octocat', '/octocat/hello-world', 'octocat/hello-world/issues',
    'https://evil.example/octocat/hello-world',
    'https://github.com.evil.example/octocat/hello-world',
    'https://github.com/octocat/hello-world/issues',
    'https://github.com/',
    'not a repository'
  ]) assert.equal(sync.parseRepo(value), null, String(value));
});

test('youtubeVideoId accepts IDs and supported YouTube URL formats', () => {
  const id = 'SpwzRDUQ1GI';
  assert.equal(sync.youtubeVideoId(id), id);
  assert.equal(sync.youtubeVideoId('https://youtu.be/' + id), id);
  assert.equal(sync.youtubeVideoId('https://www.youtube.com/watch?v=' + id), id);
  assert.equal(sync.youtubeVideoId('https://www.youtube.com/embed/' + id), id);
});

test('youtubeVideoId rejects lookalike hosts and invalid IDs', () => {
  assert.equal(sync.youtubeVideoId('https://notyoutube.com/watch?v=SpwzRDUQ1GI'), null);
  assert.equal(sync.youtubeVideoId('https://youtube.com.evil.example/watch?v=SpwzRDUQ1GI'), null);
  assert.equal(sync.youtubeVideoId('https://youtu.be.evil.example/SpwzRDUQ1GI'), null);
  assert.equal(sync.youtubeVideoId('https://example.com/watch?v=SpwzRDUQ1GI'), null);
  assert.equal(sync.youtubeVideoId('too-short'), null);
});
