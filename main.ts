// Boost-x entry program: hand the list of quote-post addresses to the grader.
//
// The entry itself is the four public quote posts named in POSTS.json, each
// quoting a different @makefunai pool post, written in its own words with
// make.fun and a play code in the text, and liked from the same account.
// This program only copies POSTS.json from the repository root into the
// output directory and exits 0. It validates the list first so a malformed
// file fails loudly here instead of silently at grading time.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POSTS.json');

const parsed: unknown = JSON.parse(readFileSync(source, 'utf8'));
const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 post addresses');
  process.exit(1);
}
const pattern = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
for (const post of posts) {
  if (typeof post !== 'string' || !pattern.test(post)) {
    console.error(`not a post address: ${String(post)}`);
    process.exit(1);
  }
}
if (new Set(posts).size !== posts.length) {
  console.error('POSTS.json lists the same post twice');
  process.exit(1);
}
const handles = new Set(
  (posts as string[]).map((post) => post.split('/')[3].toLowerCase()),
);
if (handles.size !== 1) {
  console.error('all posts must come from one X account');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'POSTS.json'));
console.log(`handed in ${posts.length} post addresses`);
