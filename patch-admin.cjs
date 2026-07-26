const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

code = code.replace(
  /className="w-full p-4 border border-gray-300 dark:border-gray-700 rounded-lg bg-transparent h-64 font-mono text-sm"/,
  'className="w-full p-4 border border-gray-300 dark:border-gray-700 rounded-lg bg-transparent h-64 font-mono text-sm"\n                placeholder="Tulis draf chapter Anda di sini.\\nUntuk menambahkan placeholder gambar, ketik: [gambar: Deskripsi gambar yang diinginkan]"'
);

// also add a small hint below the textarea
code = code.replace(
  /<\/textarea>/,
  '</textarea>\n              <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">\n                <Info className="w-3 h-3" />\n                Tips: Gunakan <code>[gambar: deskripsi]</code> untuk menambahkan placeholder gambar di draf Anda.\n              </p>'
);

// We need to import Info if not already
if (!code.includes('Info } from \'lucide-react\'') && !code.includes('Info,')) {
  code = code.replace(
    /import \{([^}]+)\} from 'lucide-react';/,
    'import { $1, Info } from \'lucide-react\';'
  );
}

fs.writeFileSync('src/components/AdminDashboard.tsx', code);
