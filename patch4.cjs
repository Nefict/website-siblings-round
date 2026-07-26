const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

code = code.replace(
  '        <Link to="/" className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm">\n          &larr; Back to Chapters\n        </Link>',
  '        {!isFullscreen && (\n          <Link to="/" className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm">\n            &larr; Back to Chapters\n          </Link>\n        )}'
);

code = code.replace(
  '        <header className="space-y-4">',
  '        {!isFullscreen && (\n        <header className="space-y-4">'
);

code = code.replace(
  '          <div className="text-sm text-gray-500 dark:text-gray-400">\n            Published {format(new Date(chapter.createdAt), \'MMMM d, yyyy\')}\n          </div>\n        </header>',
  '          <div className="text-sm text-gray-500 dark:text-gray-400">\n            Published {format(new Date(chapter.createdAt), \'MMMM d, yyyy\')}\n          </div>\n        </header>\n        )}'
);

fs.writeFileSync('src/components/ChapterView.tsx', code);
