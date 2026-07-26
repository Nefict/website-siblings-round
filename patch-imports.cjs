const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

code = code.replace(
  "import { doc, getDoc, collection, query, where, onSnapshot, orderBy, setDoc, deleteDoc, addDoc } from 'firebase/firestore';",
  "import { doc, getDoc, getDocs, collection, query, where, onSnapshot, orderBy, setDoc, deleteDoc, addDoc } from 'firebase/firestore';"
);

fs.writeFileSync('src/components/ChapterView.tsx', code);
