const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

code = code.replace(
  'Minimize } from \'lucide-react\';',
  'Minimize, CheckCircle2, ArrowRight } from \'lucide-react\';'
);

code = code.replace(
  'const { user, isAdmin } = useAuth();',
  'const { user, isAdmin } = useAuth();\n  const [isRead, setIsRead] = useState(false);\n  const [nextChapter, setNextChapter] = useState<Chapter | null>(null);'
);

code = code.replace(
  '          setChapter(chapterData);',
  '          setChapter(chapterData);\n          \n          // Fetch next chapter\n          const chaptersRef = collection(db, \'chapters\');\n          const q = query(\n            chaptersRef,\n            where(\'status\', \'==\', \'published\'),\n            where(\'order\', \'>\', chapterData.order),\n            orderBy(\'order\', \'asc\')\n          );\n          const nextChapterSnap = await getDocs(q);\n          if (!nextChapterSnap.empty) {\n            setNextChapter({ id: nextChapterSnap.docs[0].id, ...nextChapterSnap.docs[0].data() } as Chapter);\n          } else {\n            setNextChapter(null);\n          }'
);

code = code.replace(
  '  }, [chapterId]);',
  '  }, [chapterId]);\n\n  // Check if read\n  useEffect(() => {\n    if (!user || !chapterId) return;\n    const checkRead = async () => {\n      const docRef = doc(db, \'users\', user.uid, \'readChapters\', chapterId);\n      const docSnap = await getDoc(docRef);\n      setIsRead(docSnap.exists());\n    };\n    checkRead();\n  }, [user, chapterId]);\n\n  const markAsRead = async () => {\n    if (!user || !chapterId) return;\n    try {\n      const docRef = doc(db, \'users\', user.uid, \'readChapters\', chapterId);\n      await setDoc(docRef, {\n        chapterId,\n        userId: user.uid,\n        readAt: Date.now()\n      });\n      setIsRead(true);\n    } catch (error) {\n      console.error("Error marking as read:", error);\n    }\n  };\n'
);

code = code.replace(
  '      <section className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800">',
  '      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-8 border-t border-gray-200 dark:border-gray-800">\n        <Link to="/" className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium transition-colors">\n          &larr; Menu Utama\n        </Link>\n        \n        <div className="flex items-center gap-3">\n          {user && (\n            <button\n              onClick={markAsRead}\n              disabled={isRead}\n              className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${isRead ? \'bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 cursor-default\' : \'bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:opacity-90 shadow-sm\'}`}\n            >\n              {isRead ? (\n                <>\n                  <CheckCircle2 className="w-5 h-5" />\n                  Sudah Dibaca\n                </>\n              ) : (\n                \'Tandai Selesai\'\n              )}\n            </button>\n          )}\n          \n          {nextChapter && (\n            <Link\n              to={`/chapter/${nextChapter.id}`}\n              onClick={() => { if (user) markAsRead(); }}\n              className="flex items-center gap-2 px-6 py-2.5 rounded-full font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors shadow-sm"\n            >\n              Bab Selanjutnya\n              <ArrowRight className="w-5 h-5" />\n            </Link>\n          )}\n        </div>\n      </div>\n\n      <section className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800">'
);

fs.writeFileSync('src/components/ChapterView.tsx', code);
