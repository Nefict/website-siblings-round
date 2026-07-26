const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

code = code.replace(
  /  const paragraphs = useMemo\(\(\) => \{\n    return content.split\(\/\\\\n\\\\n\+\/\).filter\(p => p.trim\(\) !== ''\);\n  \}, \[content\]\);/,
  `  const paragraphs = useMemo(() => {
    let normalized = content;
    // Ensure block elements are treated as paragraphs if there are no newlines
    normalized = normalized.replace(/<\\/(p|div|h[1-6]|ul|ol|blockquote)>/gi, '</$1>\\n\\n');
    return normalized.split(/\\n\\n+/).filter(p => p.trim() !== '');
  }, [content]);`
);

code = code.replace(
  /      const utterance = new SpeechSynthesisUtterance\(paragraphs\[currentIndex\]\);/,
  `      const plainText = paragraphs[currentIndex].replace(/<[^>]*>?/gm, '');
      const utterance = new SpeechSynthesisUtterance(plainText);`
);

code = code.replace(
  /<p className="whitespace-pre-wrap m-0">\{p\}<\/p>/g,
  '<div className="whitespace-pre-wrap m-0" dangerouslySetInnerHTML={{ __html: p }} />'
);

fs.writeFileSync('src/components/ChapterContent.tsx', code);
