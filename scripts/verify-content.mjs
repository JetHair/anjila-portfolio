import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function checkText(filePath, content) {
  if (/\bnepal(?:i)?\b/i.test(content)) {
    errors.push(`Disallowed regional text found in ${filePath}`);
  }
}

function checkImage(filePath, val) {
  if (!val || typeof val !== 'string') return;
  if (val.startsWith('http://') || val.startsWith('https://')) return;
  const rel = val.startsWith('/images/') ? val : `/images/portfolio/${val}`;
  const diskPath = path.join(root, 'public', rel);
  if (!fs.existsSync(diskPath)) {
    errors.push(`Missing image asset referenced in ${filePath}: ${rel}`);
  }
}

for (const col of ['projects', 'artworks']) {
  const dir = path.join(root, 'src', 'content', col);
  if (!fs.existsSync(dir)) {
    errors.push(`Missing content directory: ${dir}`);
    continue;
  }
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
  if (files.length === 0) {
    errors.push(`No JSON entries found in ${dir}`);
  }
  for (const file of files) {
    const full = path.join(dir, file);
    const raw = fs.readFileSync(full, 'utf-8');
    checkText(full, raw);
    const data = JSON.parse(raw);
    if (!data.title || typeof data.title !== 'string') {
      errors.push(`Missing title in ${full}`);
    }
    if (!Number.isInteger(data.year)) {
      errors.push(`Invalid year in ${full}`);
    }
    checkImage(full, data.coverImage);
    checkImage(full, data.image);
    for (const sec of data.contentSections ?? []) {
      checkImage(full, sec.image);
    }
  }
}

if (errors.length > 0) {
  console.error('Content verification failed:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}

console.log('Content & asset verification passed!');
