const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

code = code.replace(
  'where(\'order\', \'>\', chapterData.order),\n            orderBy(\'order\', \'asc\')\n          );',
  'where(\'order\', \'>\', chapterData.order),\n            orderBy(\'order\', \'asc\'),\n            limit(1)\n          );'
);

fs.writeFileSync('src/components/ChapterView.tsx', code);
