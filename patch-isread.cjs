const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

code = code.replace(
  'const { user, profile, isAdmin } = useAuth();',
  'const { user, profile, isAdmin } = useAuth();\n  const [isRead, setIsRead] = useState(false);\n  const [nextChapter, setNextChapter] = useState<Chapter | null>(null);'
);

fs.writeFileSync('src/components/ChapterView.tsx', code);
