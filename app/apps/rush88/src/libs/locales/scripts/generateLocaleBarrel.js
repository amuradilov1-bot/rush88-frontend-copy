/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const lang = 'en';

// The 'locales' folder is the parent of the 'scripts' folder
const localesRoot = path.resolve(__dirname, '..');
const langDir = path.join(localesRoot, lang);
const outputFile = path.join(localesRoot, 'index.ts');

if (!fs.existsSync(langDir)) {
  console.error(`Directory ${langDir} does not exist.`);
  process.exit(1);
}

// Get all JSON files inside the language folder
const files = fs.readdirSync(langDir).filter(f => f.endsWith('.json'));

// Generate barrel content
const barrelContent =
  files
    .map(file => {
      const name = path.basename(file, '.json');
      return `export { default as ${name} } from './${lang}/${file}';`;
    })
    .join('\n') + '\n';

// Write to locales/index.ts
fs.writeFileSync(outputFile, barrelContent);
console.log(`✅ Barrel file generated at ${outputFile}`);
