const fs = require('fs');
const path = require('path');

const root = __dirname;
const indexPath = path.join(root, 'index.html');
const outputPath = path.join(root, 'standalone.html');

let html = fs.readFileSync(indexPath, 'utf8');

html = html.replace(/src="assets\/([^"]+\.png)"/g, (match, fileName) => {
  const assetPath = path.join(root, 'assets', fileName);
  if (!fs.existsSync(assetPath)) {
    throw new Error(`Missing asset: ${assetPath}`);
  }
  const encoded = fs.readFileSync(assetPath).toString('base64');
  return `src="data:image/png;base64,${encoded}"`;
});

fs.writeFileSync(outputPath, html, 'utf8');
console.log(`Wrote ${outputPath}`);
