import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const assets = join(root, 'assets');
mkdirSync(assets, { recursive: true });

const files = [
  ['node_modules/alpinejs/dist/cdn.min.js', 'assets/alpine.min.js'],
  ['node_modules/lucide/dist/umd/lucide.min.js', 'assets/lucide.min.js'],
];

let missing = false;
for (const [src, dest] of files) {
  const srcPath = join(root, src);
  if (!existsSync(srcPath)) {
    console.error('MISSING: ' + srcPath + ' (run npm install first)');
    missing = true;
    continue;
  }
  copyFileSync(srcPath, join(root, dest));
  console.log('copied ' + src + ' -> ' + dest);
}

process.exit(missing ? 1 : 0);
