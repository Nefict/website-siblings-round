const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');
code = code.replace(
  /const audioUrl = \`\/audio\/voice\/C\$\{chapterOrder\}\.\$\{index \+ 1\}\.mp3\`;/,
  'const audioUrl = `/audio/voice/C${chapterOrder}.${index + 1}.mp3?v=1`;'
);
code = code.replace(
  /src="\/sprite\/Yuiki\.png"/,
  'src="/sprite/Yuiki.png?v=1"'
);
fs.writeFileSync('src/components/ChapterContent.tsx', code);
