const fs = require('fs');
let code = fs.readFileSync('src/lib/firebase.ts', 'utf8');

if (!code.includes('getStorage')) {
  code = code.replace(
    /import \{ getFirestore \} from 'firebase\/firestore';/,
    "import { getFirestore } from 'firebase/firestore';\\nimport { getStorage } from 'firebase/storage';"
  );
  
  code += "\\nexport const storage = getStorage(app);\\n";
  
  fs.writeFileSync('src/lib/firebase.ts', code);
}
