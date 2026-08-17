const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/app/(dashboard)/superadmin/page.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// Find <button ...> that doesn't have onClick=
let modified = content.replace(/<button(?![^>]*onClick)[^>]*>/g, (match) => {
  return match.replace('<button', '<button onClick={() => alert("This action is not available in the demo.")}');
});

if (content !== modified) {
  fs.writeFileSync(filePath, modified);
  console.log(`Updated page.tsx`);
}
