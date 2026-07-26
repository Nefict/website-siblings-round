const fs = require('fs');
let code = fs.readFileSync('src/lib/firebase.ts', 'utf8');

code = code.replace(/;\s*\\nimport \{ getStorage/, ";\nimport { getStorage");
code = code.replace(/firebaseConfig\);\s*\\nexport const storage/, "firebaseConfig);\nexport const storage");
code = code.replace(/\\n/g, "\n");

fs.writeFileSync('src/lib/firebase.ts', code);
