// Build the game for offline use with the scripts in the same order as the online page.
const fs = require('node:fs');
const path = require('node:path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8').replace(/\r\n/g, '\n');
const output = path.join(__dirname, 'Desk-Shift-V1-Offline.html');
const scripts = ['art.js', 'cases.js', 'training.js', 'app.js'];
const code = scripts.map(read).join('\n');
new Function(code);
const offline = read('index.html')
  .replace(/((?:src|href)="[a-z-]+\.(?:js|css))\?v=[\d.]+"/g, '$1"')
  .replace('<link rel="stylesheet" href="style.css">', () => `<style>\n${read('style.css')}\n</style>`)
  .replace(scripts.map(name => `<script src="${name}"></script>`).join('\n'), () => `<script>\n${code}\n</script>`);
if (/<script src=|<link rel="stylesheet"/.test(offline)) throw Error('Check the script and stylesheet paths in index.html.');
if (process.argv.includes('--check')) {
  if (read(path.basename(output)) !== offline) throw Error('Run node offline.cjs to refresh the offline game.');
  console.log('Offline build matches the source.');
} else {
  fs.writeFileSync(output, offline);
  console.log(`Wrote ${path.basename(output)}.`);
}
