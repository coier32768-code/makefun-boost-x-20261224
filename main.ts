import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function readPosts(source: string): string[] {
  const raw = readFileSync(source, 'utf8');
  const parsed = JSON.parse(raw) as { posts?: unknown };

  if (!parsed || !Array.isArray(parsed.posts)) {
    throw new Error(`${source} must hold an object with a "posts" array`);
  }
  if (parsed.posts.length < 1 || parsed.posts.length > 4) {
    throw new Error(`${source} must name 1 to 4 posts, found ${parsed.posts.length}`);
  }

  const posts: string[] = [];
  for (const value of parsed.posts) {
    if (typeof value !== 'string') {
      throw new Error(`${source} contains a post address that is not a string`);
    }
    if (!/^https?:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[^/\s]+\/status\/\d+/i.test(value)) {
      throw new Error(`${source} contains something that is not an X post address: ${value}`);
    }
    posts.push(value);
  }
  return posts;
}

try {
  const source = join(botDir, 'POSTS.json');
  const posts = readPosts(source);
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, 'POSTS.json');
  writeFileSync(target, `${JSON.stringify({ posts }, null, 2)}\n`, 'utf8');
  console.log(`Wrote ${posts.length} post address(es) to ${target}`);
} catch (error) {
  console.error(`boost-x entry failed: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
