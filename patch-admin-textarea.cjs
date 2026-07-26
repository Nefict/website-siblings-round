const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

code = code.replace(
  /placeholder="Tulis draf chapter Anda di sini.\\nUntuk menambahkan placeholder gambar, ketik: \[gambar: Deskripsi gambar yang diinginkan\]"\s*\/>/g,
  `placeholder="Tulis draf chapter Anda di sini.\\nUntuk menambahkan gambar, gunakan format: [gambar: https://link-gambar.com/contoh.png]\\nUntuk placeholder, ketik: [gambar: Deskripsi gambar]"
               />
              <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                <Info className="w-3 h-3" />
                Tips: Gunakan <code>[gambar: link-url]</code> untuk menampilkan gambar asli dari URL, atau <code>[gambar: deskripsi]</code> untuk placeholder.
              </p>`
);

// Add window.scrollTo(0, 0) for editing
code = code.replace(
  /setIsEditing\('new'\);/g,
  `setIsEditing('new');\n              window.scrollTo({ top: 0, behavior: 'smooth' });`
);

code = code.replace(
  /setIsEditing\(chapter\.id\);/g,
  `setIsEditing(chapter.id);\n                          window.scrollTo({ top: 0, behavior: 'smooth' });`
);

fs.writeFileSync('src/components/AdminDashboard.tsx', code);
