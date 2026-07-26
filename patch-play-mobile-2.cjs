const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

const targetStr = "className={`relative group transition-colors duration-300 ${playingIndex === idx ? 'bg-indigo-50 dark:bg-indigo-900/30 rounded-xl p-4 -mx-4 shadow-sm border border-indigo-100 dark:border-indigo-800/50' : 'mb-6'}`}";

const newStr = "className={`relative group transition-colors duration-300 pl-10 sm:pl-0 ${playingIndex === idx ? 'bg-indigo-50 dark:bg-indigo-900/30 rounded-xl p-4 sm:p-4 -mx-4 shadow-sm border border-indigo-100 dark:border-indigo-800/50' : 'mb-6'}`}";

code = code.replace(targetStr, newStr);

fs.writeFileSync('src/components/ChapterContent.tsx', code);
