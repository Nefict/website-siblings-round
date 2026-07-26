const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

code = code.replace(
  /<div className="fixed bottom-0 right-0 sm:right-8 md:right-16 lg:right-24 z-40 pointer-events-none fade-in slide-in-from-bottom-10 animate-in duration-700">/g,
  '<div className="fixed bottom-0 left-0 sm:left-8 md:left-16 lg:left-24 z-40 pointer-events-none fade-in slide-in-from-bottom-10 animate-in duration-700">'
);

fs.writeFileSync('src/components/ChapterContent.tsx', code);
