// Writes the entry text to entry.txt
const fs = require('node:fs');
const path = require('node:path');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), "I'm sorry I didn't call you back the night before you left \u2014 I was 24 and thought we had time.", 'utf8');
