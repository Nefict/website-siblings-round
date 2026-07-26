const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

const replacementFunc = `
  const renderParagraphContent = (p: string) => {
    const imgRegex = /\\[(?:gambar|image):\\s*(.*?)\\]/gi;
    if (imgRegex.test(p)) {
      return p.replace(imgRegex, (match, desc) => {
        return \`
          <div class="my-6 p-8 sm:p-12 rounded-2xl border-2 border-dashed border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50 flex flex-col items-center justify-center text-center gap-3 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800">
            <svg class="w-10 h-10 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <div>
              <div class="font-medium text-gray-600 dark:text-gray-300 text-base font-sans">Visual Placeholder</div>
              <div class="text-sm text-gray-400 dark:text-gray-500 mt-1 font-sans">\${desc}</div>
            </div>
          </div>
        \`;
      });
    }
    return p;
  };
`;

code = code.replace(
  /const playFromIndex = \(startIndex: number\) => \{/,
  replacementFunc + '\n  const playFromIndex = (startIndex: number) => {'
);

code = code.replace(
  /<div className="whitespace-pre-wrap m-0" dangerouslySetInnerHTML=\{\{ __html: p \}\} \/>/g,
  '<div className="whitespace-pre-wrap m-0" dangerouslySetInnerHTML={{ __html: renderParagraphContent(p) }} />'
);

fs.writeFileSync('src/components/ChapterContent.tsx', code);
