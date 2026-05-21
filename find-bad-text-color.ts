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
const regex = /className=(?:\{cn\()?["'][^"']*(bg-\[#52C41A\]|bg-\[#FA8C16\]|bg-\[#FF4D4F\]|bg-\[#1677FF\])[^"']*["']/g;

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf-8');
  let match;
  while ((match = regex.exec(content)) !== null) {
    const cls = match[0];
    if (!cls.includes('text-white') && !cls.includes('text-[#FFFFFF]') && !cls.includes('text-')) {
      // Find out if it's just a dot (w-2 h-2, etc)
      if (cls.includes('w-1 ') || cls.includes('w-2 ') || cls.includes('w-3 ') || cls.includes('w-4 ') || cls.includes('w-1.5 ')) {
        continue; // likely a dot or a shape without text
      }
      console.log(`Potential issue in ${file}:`);
      console.log(cls);
    }
  }
});
