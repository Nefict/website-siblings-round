const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

code = code.replace(
  /className=\`w-32 sm:w-48 md:w-64 lg:w-72 object-contain transition-transform duration-500 \$\{\!isPaused \? 'scale-105' : 'scale-100 opacity-80'\}\`/g,
  'className={`w-24 sm:w-48 md:w-64 lg:w-72 object-contain transition-all duration-500 opacity-50 sm:opacity-100 ${!isPaused ? \'scale-105\' : \'scale-100 opacity-30 sm:opacity-80\'}`}'
);

fs.writeFileSync('src/components/ChapterContent.tsx', code);
