const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

code = code.replace(
  /className=\`p-2\.5 rounded-full/g,
  'className={`p-2 sm:p-2.5 rounded-full'
);

fs.writeFileSync('src/components/ChapterContent.tsx', code);
