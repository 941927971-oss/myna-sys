import fs from 'fs';
import path from 'path';

function getFiles(startPath: string): string[] {
  let results: string[] = [];
  const list = fs.readdirSync(startPath);
  for (let file of list) {
    file = path.join(startPath, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      results = results.concat(getFiles(file));
    } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
      results.push(file);
    }
  }
  return results;
}

const files = getFiles('src');

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf-8');
  const regex = /<(input|textarea|select|Input|Select)[^>]+>/gi;
  let match;
  while ((match = regex.exec(content)) !== null) {
    const text = match[0];
    if (text.includes('value=') && !String(text).includes('onChange') && !String(text).includes('readOnly') && !String(text).includes('defaultValue') && !String(text).includes('disabled')) {
      console.log(`Found in ${file}:\n${text}\n---`);
    }
  }
});
