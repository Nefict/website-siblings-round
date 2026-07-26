const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

const oldSplit = `  const paragraphs = useMemo(() => {
    return content.split(/\\n\\n+/).filter(p => p.trim() !== '');
  }, [content]);`;

const newSplit = `  const paragraphs = useMemo(() => {
    let normalized = content;
    normalized = normalized.replace(/<\\/(p|div|h[1-6]|ul|ol|blockquote)>/gi, '</$1>\\n\\n');
    return normalized.split(/\\n\\n+/).filter(p => p.trim() !== '');
  }, [content]);`;

code = code.replace(oldSplit, newSplit);
fs.writeFileSync('src/components/ChapterContent.tsx', code);
