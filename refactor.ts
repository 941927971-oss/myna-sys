import fs from 'fs';
import path from 'path';

const dir = 'src/components';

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

const replaceMap: Record<string, string> = {
  // Catch missed text/bg colors
  'text-rose-600': 'text-[#FF4D4F]',
  'text-red-500': 'text-[#FF4D4F]',
  'text-red-600': 'text-[#FF4D4F]',
  'text-rose-500': 'text-[#FF4D4F]',
  'text-amber-500': 'text-[#FA8C16]',
  'text-amber-600': 'text-[#FA8C16]',
  'text-emerald-500': 'text-[#52C41A]',
  'text-emerald-600': 'text-[#52C41A]',
  
  'bg-emerald-600': 'bg-[#52C41A]',
  'bg-emerald-500': 'bg-[#52C41A]',
  'bg-rose-600': 'bg-[#FF4D4F]',
  'bg-rose-500': 'bg-[#FF4D4F]',
  'bg-red-500': 'bg-[#FF4D4F]',
  'bg-red-600': 'bg-[#FF4D4F]',
  'bg-amber-500': 'bg-[#FA8C16]',
  'bg-amber-600': 'bg-[#FA8C16]',
  
  'bg-indigo-600': 'bg-[#1677FF]', // mapping indigo to primary to keep the tech blue unified
  'bg-blue-300': 'bg-[#BAE0FF]',
  'border-blue-300': 'border-[#1677FF]',
  
  // Neutral catch-alls
  'bg-gray-100': 'bg-[#F5F5F5]',
  'bg-gray-50': 'bg-[#FAFAFA]',
  'text-gray-900': 'text-[#000000D9]',
  'text-gray-600': 'text-[#00000073]',
  'text-gray-500': 'text-[#00000073]',
  'border-gray-200': 'border-[#F0F0F0]',
  
  // Specific replacements
  '#10b981': '#52c41a', // emerald
  '#f59e0b': '#fa8c16', // amber
  '#ef4444': '#ff4d4f', // rose
};

const files = getFiles(dir);

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  let original = content;

  for (const [key, value] of Object.entries(replaceMap)) {
    const regex = new RegExp(key, 'g');
    content = content.replace(regex, value);
  }
  
  if (content !== original) {
    fs.writeFileSync(file, content, 'utf-8');
    console.log(`Updated ${file}`);
  }
});

console.log('Refactor complete.');
