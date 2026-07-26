const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

code = code.replace(
  /<ChapterContent\s+content=\{chapter.content\}\s+highlights=\{highlights\}\s+showHighlights=\{showHighlights\}\s+onPointerUp=\{handlePointerUp\}\s+contentRef=\{contentRef\}\s*\/>/g,
  `<ChapterContent
            content={chapter.content}
            highlights={highlights}
            showHighlights={showHighlights}
            onPointerUp={handlePointerUp}
            contentRef={contentRef}
            chapterOrder={chapter.order}
          />`
);

fs.writeFileSync('src/components/ChapterView.tsx', code);
