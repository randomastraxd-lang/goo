const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let newContent = content
    .replace(/Rent Go/g, 'Rent Go')
    .replace(/rentgo/g, 'rentgo')
    .replace(/RENTGO/g, 'RENTGO')
    .replace(/rent-go/g, 'rent-go')
    .replace(/RENT-GO/g, 'RENT-GO')
    .replace(/Rent Go/g, 'Rent Go')
    .replace(/Rent Go/g, 'Rent Go')
    .replace(/rent go/ig, 'rent go');

  if (content !== newContent) {
    fs.writeFileSync(filePath, newContent, 'utf8');
    console.log('Updated', filePath);
  }
}

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (['node_modules', '.next', '.git'].includes(file)) continue;
      walk(fullPath);
    } else {
      if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts') || fullPath.endsWith('.json') || fullPath.endsWith('.md') || fullPath.endsWith('.html') || fullPath.endsWith('.js') || fullPath.endsWith('.css')) {
        replaceInFile(fullPath);
      }
    }
  }
}

walk(path.join(__dirname, '..'));
