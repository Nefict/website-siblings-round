const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

code = code.replace(
  'if (containerRef.current?.requestFullscreen) {\n        containerRef.current.requestFullscreen()',
  'if (document.documentElement.requestFullscreen) {\n        document.documentElement.requestFullscreen()'
);

code = code.replace(
  '<div ref={containerRef} className={`relative ${isFullscreen ? "bg-white dark:bg-gray-950 px-4 py-8 overflow-y-auto w-full h-full" : ""}`}>\n      <div className={`max-w-3xl mx-auto space-y-12 pb-24 relative ${isFullscreen ? "min-h-screen" : ""}`}>',
  '<div ref={containerRef} className="max-w-3xl mx-auto space-y-12 pb-24 relative">'
);

code = code.replace(
  '        </section>\n      )}\n    </div>\n    </div>\n  );\n}',
  '        </section>\n      )}\n    </div>\n  );\n}'
);

fs.writeFileSync('src/components/ChapterView.tsx', code);
