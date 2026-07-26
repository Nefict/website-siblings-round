const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

code = code.replace(
  /<div className="absolute -left-12 sm:-left-16 top-1 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">/g,
  '<div className="absolute right-0 -top-3 sm:top-1 sm:right-auto sm:-left-16 flex items-center justify-center opacity-60 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 z-10">'
);

fs.writeFileSync('src/components/ChapterContent.tsx', code);
