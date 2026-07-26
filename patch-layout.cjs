const fs = require('fs');
let code = fs.readFileSync('src/components/Layout.tsx', 'utf8');

code = code.replace(
  /<LogOut className="w-4 h-4" \/>\s*Sign Out/g,
  '<LogOut className="w-4 h-4" />\n                  <span className="hidden sm:inline">Sign Out</span>'
);

code = code.replace(
  /<Settings className="w-4 h-4" \/>\s*Admin/g,
  '<Settings className="w-4 h-4" />\n                    <span className="hidden sm:inline">Admin</span>'
);

code = code.replace(
  />\s*Bookmarks\s*<\/Link>/g,
  '>\n                  <span className="hidden sm:inline">Bookmarks</span>\n                  <span className="sm:hidden text-xs">Bkmk</span>\n                </Link>'
);

fs.writeFileSync('src/components/Layout.tsx', code);
