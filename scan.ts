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

const files = getFiles('src/components');

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf-8');
  const simpleHtml = content.replace(/\n/g, ' ');
  // Match a tag up to > or />
  const regex = /<(input|textarea|select|Input|Select)\s([^>]*?)\/?>/g;
  
  let match;
  while ((match = regex.exec(simpleHtml)) !== null) {
    const rawTag = match[0];
    const attrs = match[2];
    
    if (attrs.includes('value=') && !attrs.includes('onChange') && !attrs.includes('readOnly') && !attrs.includes('defaultValue')) {
      console.log(`Found in ${file}:\n${rawTag}\n---`);
    }
  }
});
