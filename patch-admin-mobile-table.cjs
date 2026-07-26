const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

code = code.replace(
  /<tr key=\{chapter\.id\} className="hover:bg-gray-50 dark:hover:bg-gray-800\/20 transition-colors">/g,
  '<tr key={chapter.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/20 transition-colors cursor-pointer sm:cursor-default" onClick={() => { setFormData({ title: chapter.title, content: chapter.content, order: chapter.order, status: chapter.status }); setIsEditing(chapter.id); window.scrollTo({ top: 0, behavior: \'smooth\' }); }}>'
);

code = code.replace(
  /<button\s+onClick=\{\(\) => \{\s+setFormData\(\{ title: chapter\.title, content: chapter\.content, order: chapter\.order, status: chapter\.status \}\);\s+setIsEditing\(chapter\.id\);\s+window\.scrollTo\(\{ top: 0, behavior: 'smooth' \}\);\s+\}\}\s+className="p-2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition"\s*>\s*<Edit2 className="w-4 h-4" \/>\s*<\/button>/,
  `<button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setFormData({ title: chapter.title, content: chapter.content, order: chapter.order, status: chapter.status });
                          setIsEditing(chapter.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="p-2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition hidden sm:inline-flex"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>`
);

code = code.replace(
  /<button\s+onClick=\{\(\) => setChapterToDelete\(chapter\.id\)\}\s+className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition"\s*>/,
  `<button 
                        onClick={(e) => { e.stopPropagation(); setChapterToDelete(chapter.id); }}
                        className="p-2 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition"
                      >`
);

fs.writeFileSync('src/components/AdminDashboard.tsx', code);
