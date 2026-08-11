const fs = require('fs');
const path = require('path');

const scenesDir = path.join(__dirname, 'src', 'components', 'landing', 'scenes');

const replacements = [
  // 1. Light backgrounds to Pure Black / Dark
  { regex: /bg-\[#F2F2F2\]/g, replacement: 'bg-[#030305]' },
  { regex: /bg-\[#F4F4F4\]/g, replacement: 'bg-[#030305]' },
  { regex: /bg-slate-50/g, replacement: 'bg-[#030305]' },
  { regex: /bg-white/g, replacement: 'bg-[#111111]' }, // Usually used for surfaces in light mode, now elevated dark
  
  // 2. Light mode text to Dark mode text
  { regex: /text-slate-900/g, replacement: 'text-white' },
  { regex: /text-slate-800/g, replacement: 'text-white' },
  { regex: /text-\[#1A1A1A\]/g, replacement: 'text-white' },
  { regex: /text-black/g, replacement: 'text-white' },
  { regex: /text-slate-600/g, replacement: 'text-white/60' },
  { regex: /text-slate-500/g, replacement: 'text-white/60' },
  { regex: /text-\[#EADDD7\]/g, replacement: 'text-white' },

  // 3. Borders
  { regex: /border-slate-200/g, replacement: 'border-white/10' },
  { regex: /border-slate-100/g, replacement: 'border-white/10' },
  { regex: /border-\[#E5E5E5\]/g, replacement: 'border-white/10' },
  { regex: /border-\[#1A1A1A\]/g, replacement: 'border-white/10' },
  { regex: /border-\[#1A1A1A\]\/20/g, replacement: 'border-white/10' },
  { regex: /border-black\/10/g, replacement: 'border-white/10' },

  // 4. Rainbow Colors (Editorial & Scattered Cards)
  { regex: /bg-\[#E32B66\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#F36924\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#F3DE18\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#2EA84A\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#335CE5\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#8E44AD\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#A0522D\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#95A5A6\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#34495E\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#EADDD7\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#5A63A8\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#16A34A\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#8B5CF6\]/g, replacement: 'bg-[#111111]' },
  { regex: /bg-\[#2563EB\]/g, replacement: 'bg-[#111111]' },

  // Let's protect specific semantic things if needed, but for now we wipe them.
  // Exception: if 'bg-white' was used as text color equivalent in some places (like spans), it will be dark. Let's be careful.
  // We'll leave `bg-white` replacement out of the global regex and handle it specifically if we must, 
  // but replacing `bg-white` with `bg-[#111111]` on surfaces usually works well for dark mode conversion.
];

function processDirectory(dir) {
  const files = fs.readdirSync(dir);

  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let originalContent = content;

      for (const rule of replacements) {
        content = content.replace(rule.regex, rule.replacement);
      }

      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated ${file}`);
      }
    }
  }
}

console.log("Starting color standardization...");
processDirectory(scenesDir);
console.log("Finished!");
