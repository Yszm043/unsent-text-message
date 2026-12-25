// Writes the entry text to entry.txt
const fs = require('node:fs');
const path = require('node:path');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, 'entry.txt'), "I should've told you I was proud of you at your graduation instead of asking about the job.", 'utf8');