const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

code = code.replace(
  'const [isFullscreen, setIsFullscreen] = useState(false);',
  'const [isFullscreen, setIsFullscreen] = useState(false);\n  const [readingProgress, setReadingProgress] = useState(0);'
);

code = code.replace(
  '          setShowBackToTop(currentScroll > 500);\n          \n          if (showScrollPrompt && currentScroll > 50) {',
  '          setShowBackToTop(currentScroll > 500);\n          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;\n          setReadingProgress(maxScroll > 0 ? (currentScroll / maxScroll) * 100 : 0);\n          \n          if (showScrollPrompt && currentScroll > 50) {'
);

code = code.replace(
  '  return (\n    <div ref={containerRef} className="max-w-3xl mx-auto space-y-12 pb-24 relative">',
  '  return (\n    <div ref={containerRef} className="max-w-3xl mx-auto space-y-12 pb-24 relative">\n      {isFullscreen && (\n        <div className="fixed top-0 left-0 w-full h-1.5 bg-gray-200 dark:bg-gray-800 z-50">\n          <div \n            className="h-full bg-indigo-500 transition-all duration-150" \n            style={{ width: `${readingProgress}%` }}\n          />\n        </div>\n      )}'
);

fs.writeFileSync('src/components/ChapterView.tsx', code);
