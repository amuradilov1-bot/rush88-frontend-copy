/* eslint-disable @typescript-eslint/no-var-requires */
/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const lang = 'en';

const localesRoot = path.resolve(__dirname, '..');
const langDir = path.join(localesRoot, lang);
const outputFile = path.join(localesRoot, 'index.ts');

if (!fs.existsSync(langDir)) {
  console.error(`Directory ${langDir} does not exist.`);
  process.exit(1);
}

const files = fs.readdirSync(langDir).filter(f => f.endsWith('.json'));

const barrelContent =
  files
    .map(file => {
      const name = path.basename(file, '.json');
      return `export { default as ${name} } from './${lang}/${file}';`;
    })
    .join('\n') + '\n';

fs.writeFileSync(outputFile, barrelContent);
console.log(`✅ Barrel file generated at ${outputFile}`);
