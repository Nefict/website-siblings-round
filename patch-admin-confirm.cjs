const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

// 1. Add state for delete confirmation
code = code.replace(
  /const \[adminEmailInput, setAdminEmailInput\] = useState\(''\);/,
  'const [adminEmailInput, setAdminEmailInput] = useState(\'\');\n  const [chapterToDelete, setChapterToDelete] = useState<string | null>(null);'
);

// 2. Change handleDelete to just do the deletion, and add a click handler for the trash icon
code = code.replace(
  /const handleDelete = async \(id: string\) => \{[\s\S]*?alert\("Failed to delete chapter\."\);\s*\}\s*\};/,
  `const handleDelete = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'chapters', id));
      setChapterToDelete(null);
    } catch (error) {
      console.error("Error deleting chapter:", error);
      // fallback if toast/alert needed, but alert might be blocked. Just log for now.
    }
  };`
);

// 3. Change the trash button to open the modal
code = code.replace(
  /<button\s+onClick=\{\(\) => handleDelete\(chapter.id\)\}\s+className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition"\s*>\s*<Trash2 className="w-4 h-4" \/>\s*<\/button>/g,
  `<button 
                        onClick={() => setChapterToDelete(chapter.id)}
                        className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>`
);

// 4. Add the modal JSX at the very end of the component, just inside the main wrapper
code = code.replace(
  /<\/div>\s*<\/div>\s*\);\s*\}\s*$/m,
  `
      {/* Delete Confirmation Modal */}
      {chapterToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-6 w-full max-w-sm shadow-xl">
            <h3 className="text-lg font-bold mb-2">Hapus Chapter?</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">Tindakan ini tidak dapat dibatalkan.</p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setChapterToDelete(null)}
                className="px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition"
              >
                Batal
              </button>
              <button
                onClick={() => handleDelete(chapterToDelete)}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  </div>
  );
}
`
);

fs.writeFileSync('src/components/AdminDashboard.tsx', code);
