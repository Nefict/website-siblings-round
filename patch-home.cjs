const fs = require('fs');
let code = fs.readFileSync('src/components/Home.tsx', 'utf8');

code = code.replace(
  'import { Clock, Lock, FileText } from \'lucide-react\';',
  'import { Clock, Lock, FileText, CheckCircle2 } from \'lucide-react\';\nimport { ReadChapter } from \'../types\';'
);

code = code.replace(
  'const { isAdmin } = useAuth();',
  'const { user, isAdmin } = useAuth();\n  const [readChapters, setReadChapters] = useState<Set<string>>(new Set());'
);

code = code.replace(
  '    return () => unsubscribe();\n  }, [isAdmin]);',
  '    return () => unsubscribe();\n  }, [isAdmin]);\n\n  useEffect(() => {\n    if (!user) {\n      setReadChapters(new Set());\n      return;\n    }\n    const readRef = collection(db, \'users\', user.uid, \'readChapters\');\n    const unsubscribe = onSnapshot(readRef, (snapshot) => {\n      const readIds = new Set(snapshot.docs.map(doc => doc.id));\n      setReadChapters(readIds);\n    });\n    return () => unsubscribe();\n  }, [user]);'
);

code = code.replace(
  '                      <h3 className="text-xl font-medium text-gray-900 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">\n                        Chapter {chapter.order}: {chapter.title}\n                      </h3>',
  '                      <h3 className="text-xl font-medium text-gray-900 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors flex items-center gap-2">\n                        Chapter {chapter.order}: {chapter.title}\n                        {readChapters.has(chapter.id) && (\n                          <CheckCircle2 className="w-5 h-5 text-emerald-500" title="Sudah dibaca" />\n                        )}\n                      </h3>'
);

fs.writeFileSync('src/components/Home.tsx', code);
