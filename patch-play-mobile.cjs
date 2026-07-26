const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

code = code.replace(
  /className=\`relative group transition-colors duration-300 \$\{playingIndex === idx \? 'bg-indigo-50 dark:bg-indigo-900\/30 rounded-xl p-4 -mx-4 shadow-sm border border-indigo-100 dark:border-indigo-800\/50' : 'mb-6'\}\`/g,
  'className={`relative group transition-colors duration-300 pl-10 sm:pl-0 ${playingIndex === idx ? \'bg-indigo-50 dark:bg-indigo-900/30 rounded-xl p-4 sm:p-4 -mx-4 shadow-sm border border-indigo-100 dark:border-indigo-800/50\' : \'mb-6\'}`}'
);

code = code.replace(
  /<div className="absolute right-0 -top-3 sm:top-1 sm:right-auto sm:-left-16 flex items-center justify-center opacity-60 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 z-10">/g,
  '<div className="absolute left-0 top-1 sm:-left-16 flex items-center justify-center opacity-60 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 z-10">'
);

fs.writeFileSync('src/components/ChapterContent.tsx', code);
