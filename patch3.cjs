const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

const newButton = `
            <button
              onClick={() => {
                toggleFullscreen();
                setIsFabMenuOpen(false);
              }}
              className="p-3 bg-white dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 transition"
              title={isFullscreen ? "Keluar Layar Penuh" : "Layar Penuh"}
            >
              {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            </button>
`;

code = code.replace(
  '              {showHighlights ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}\n            </button>\n          </div>\n        )}',
  '              {showHighlights ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}\n            </button>\n' + newButton + '          </div>\n        )}'
);

fs.writeFileSync('src/components/ChapterView.tsx', code);
