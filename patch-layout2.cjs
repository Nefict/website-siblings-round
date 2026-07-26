const fs = require('fs');
let code = fs.readFileSync('src/components/Layout.tsx', 'utf8');

code = code.replace(
  /import \{ Moon, Sun, BookOpen, LogIn, LogOut, Settings \} from 'lucide-react';/,
  "import { Moon, Sun, BookOpen, LogIn, LogOut, Settings, Bookmark } from 'lucide-react';"
);

code = code.replace(
  /<Link to="\/bookmarks" className="text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400">[\s\S]*?<\/Link>/,
  `<Link to="/bookmarks" className="text-sm font-medium hover:text-indigo-600 dark:hover:text-indigo-400 flex items-center gap-1">
                  <Bookmark className="w-4 h-4" />
                  <span className="hidden sm:inline">Bookmarks</span>
                </Link>`
);

fs.writeFileSync('src/components/Layout.tsx', code);
