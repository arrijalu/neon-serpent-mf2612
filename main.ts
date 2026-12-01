const { copyFileSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? __dirname;
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

try {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
