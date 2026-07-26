const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

code = code.replace(
  /) : \(\s*\{\/\* Chapter Management Section \*\/\}/g,
  ') : ( <> {/* Chapter Management Section */}'
);

code = code.replace(
  /<\/section>\s*<\/div>\s*\)\}\s*\{\/\* Delete Confirmation/g,
  '</section> </div> </>} {/* Delete Confirmation'
);

fs.writeFileSync('src/components/AdminDashboard.tsx', code);
