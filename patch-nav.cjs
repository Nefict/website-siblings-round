const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

const navCode = `
      {/* Chapter Navigation & Mark as Read */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-8 border-t border-gray-200 dark:border-gray-800">
        <Link to="/" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors">
          &larr; Menu Utama
        </Link>
        
        <div className="flex items-center gap-3">
          {user && (
            <button
              onClick={markAsRead}
              disabled={isRead}
              className={\`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all \${isRead ? 'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 cursor-default' : 'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:opacity-90 shadow-sm'}\`}
            >
              {isRead ? (
                <>
                  <CheckCircle2 className="w-5 h-5" />
                  Selesai
                </>
              ) : (
                'Tandai Selesai'
              )}
            </button>
          )}
          
          {nextChapter && (
            <Link
              to={\`/chapter/\${nextChapter.id}\`}
              onClick={() => { if (user) markAsRead(); window.scrollTo(0, 0); }}
              className="flex items-center gap-2 px-6 py-2.5 rounded-full font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Next Chapter
              <ArrowRight className="w-5 h-5" />
            </Link>
          )}
        </div>
      </div>
`;

code = code.replace(
  '      {/* Comments Section */}',
  navCode + '\n      {/* Comments Section */}'
);

fs.writeFileSync('src/components/ChapterView.tsx', code);
