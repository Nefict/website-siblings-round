const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

// We'll add a simple toast state
code = code.replace(
  /const \[chapterToDelete, setChapterToDelete\] = useState<string \| null>\(null\);/,
  "const [chapterToDelete, setChapterToDelete] = useState<string | null>(null);\n  const [toastMessage, setToastMessage] = useState<string | null>(null);\n  \n  const showToast = (msg: string) => {\n    setToastMessage(msg);\n    setTimeout(() => setToastMessage(null), 3000);\n  };"
);

// Replace all alert() with showToast()
code = code.replace(/alert\(/g, 'showToast(');

// Add the Toast UI at the bottom
code = code.replace(
  /\{chapterToDelete && \(/,
  `{toastMessage && (
        <div className="fixed top-4 right-4 z-[200] bg-gray-900 text-white px-6 py-3 rounded-xl shadow-2xl animate-in fade-in slide-in-from-top-5">
          {toastMessage}
        </div>
      )}
      
      {chapterToDelete && (`
);

fs.writeFileSync('src/components/AdminDashboard.tsx', code);
