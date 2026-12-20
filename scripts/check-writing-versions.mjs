import { execFileSync } from 'node:child_process';
import { basename } from 'node:path';
import { parse } from 'yaml';

const [base = 'origin/main', tip = 'HEAD'] = process.argv.slice(2);

function git(...args) {
  return execFileSync('git', args, { encoding: 'utf8' });
}

function articles(ref) {
  const files = git('ls-tree', '-r', '-z', ref, '--', 'src/content/writing/');
  const posts = new Map();

  for (const entry of files.split('\0').filter(Boolean)) {
    const [metadata, path] = entry.split('\t');
    if (!path.endsWith('.md')) continue;
    const [, , blob] = metadata.split(' ');
    // The filename is the article's identity even when it moves to another folder.
    posts.set(basename(path), { path, blob });
  }

  return posts;
}

function articleVersion({ path, blob }) {
  const content = git('cat-file', 'blob', blob);
  const frontmatter = content.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  if (!frontmatter) throw new Error(`${path}: missing front matter.`);

  const data = parse(frontmatter[1]);
  const latest = [...(data.changes ?? [])].sort((a, b) => new Date(a.date) - new Date(b.date)).at(-1);
  const status = data.status ?? (data.draft ? 'authoring' : 'shipped');
  const current = data.version ?? (latest && String(latest.version));

  if (current !== undefined && (typeof current !== 'string' || !/^\d+\.\d+(?:\.\d+)?$/.test(current))) {
    throw new Error(`${path}: invalid version. Quote versions such as '0.10'.`);
  }

  if (status === 'shipped') return current ?? '1.0';
  return current?.startsWith('0.') ? current : '0.1';
}

function isNewer(current, previous) {
  const next = current.split('.').map(BigInt);
  const old = previous.split('.').map(BigInt);

  for (let i = 0; i < 3; i++) {
    const difference = (next[i] ?? 0n) - (old[i] ?? 0n);
    if (difference !== 0n) return difference > 0n;
  }

  return false;
}

try {
  const previous = articles(base);
  const problems = [];

  for (const [slug, post] of articles(tip)) {
    const original = previous.get(slug);
    if (!original || original.blob === post.blob) continue;

    const oldVersion = articleVersion(original);
    const newVersion = articleVersion(post);
    if (!isNewer(newVersion, oldVersion)) {
      problems.push(`${post.path}: version '${newVersion}' must be greater than '${oldVersion}' on the remote main branch.`);
    }
  }

  if (problems.length) {
    throw new Error(`Update and commit the article versions before pushing:\n${problems.join('\n')}`);
  }
  console.log('Article version check passed.');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
