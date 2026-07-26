const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

// 1. Import Image icon
code = code.replace(
  /import \{([^}]+)\} from 'lucide-react';/,
  "import { $1, Image as ImageIcon } from 'lucide-react';"
);

// 2. Add handleInsertImage function
const insertFunc = `
  const handleInsertImage = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const currentContent = formData.content;
    const textToInsert = '\\n[gambar: https://link-gambar.com/contoh.png]\\n';
    
    const newContent = currentContent.substring(0, start) + textToInsert + currentContent.substring(end);
    
    setFormData({ ...formData, content: newContent });
    
    // Set cursor position after inserted text
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + textToInsert.length, start + textToInsert.length);
    }, 0);
  };
`;

code = code.replace(
  /const handleFindNext = \(\) => \{/,
  insertFunc + '\n  const handleFindNext = () => {'
);

// 3. Add the button in the UI next to Cari & Ganti
const imageBtn = `
                  <button 
                    type="button"
                    onClick={handleInsertImage}
                    className="flex items-center gap-2 text-sm bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 px-3 py-1.5 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition"
                    title="Sisipkan Gambar"
                  >
                    <ImageIcon className="w-4 h-4" />
                    Sisipkan Gambar
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowFind(!showFind)}`;

code = code.replace(
  /<button \s*type="button"\s*onClick=\{\(\) => setShowFind\(!showFind\)\}/,
  imageBtn
);

fs.writeFileSync('src/components/AdminDashboard.tsx', code);
