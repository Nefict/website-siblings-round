const fs = require('fs');
let code = fs.readFileSync('src/components/AdminDashboard.tsx', 'utf8');

if (!code.includes('import ImageGallery')) {
  // Add import
  code = code.replace(
    /import \{\s*useAuth\s*\} from '\.\.\/contexts\/AuthContext';/,
    "import { useAuth } from '../contexts/AuthContext';\\nimport ImageGallery from './ImageGallery';"
  );

  // Add state for active tab
  code = code.replace(
    /export default function AdminDashboard\(\) \{/,
    "export default function AdminDashboard() {\\n  const [activeTab, setActiveTab] = useState<'chapters' | 'gallery'>('chapters');"
  );

  // Update render to show tabs
  code = code.replace(
    /return \(\s*<div className="space-y-12">/,
    `return (
    <div className="space-y-8">
      {/* Admin Tabs */}
      <div className="flex items-center gap-4 border-b border-gray-200 dark:border-gray-800 pb-4">
        <button
          onClick={() => setActiveTab('chapters')}
          className={\`px-4 py-2 font-medium transition \${activeTab === 'chapters' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}\`}
        >
          Kelola Chapter
        </button>
        <button
          onClick={() => setActiveTab('gallery')}
          className={\`px-4 py-2 font-medium transition \${activeTab === 'gallery' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'}\`}
        >
          Galeri Gambar
        </button>
      </div>

      {activeTab === 'gallery' ? (
        <ImageGallery showToast={showToast} />
      ) : (`
  );

  // Close the ternary operator at the end
  code = code.replace(
    /\{\/\* Delete Confirmation Modal \*\/\}/,
    `)}
      
      {/* Delete Confirmation Modal */}`
  );
  
  // Wrap the chapter management in a div just in case
  code = code.replace(
    /<section className="space-y-6">/,
    `<div className="space-y-12">\n      <section className="space-y-6">`
  );
  code = code.replace(
    /<\/section>\s*\}\)\}\s*\{\/\* Delete Confirmation Modal \*\/\}/,
    `</section>\n      </div>\n      )}`
  );

  fs.writeFileSync('src/components/AdminDashboard.tsx', code);
}
