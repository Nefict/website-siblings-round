const fs = require('fs');
const ts = Date.now();

let homeCode = fs.readFileSync('src/components/Home.tsx', 'utf8');
homeCode = homeCode.replace(
  /src="\/image\/siblings_round_menu\.png\?t=\d+"/g,
  'src="/image/siblings_round_menu.png?t=' + ts + '"'
);
fs.writeFileSync('src/components/Home.tsx', homeCode);

let contentCode = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');
contentCode = contentCode.replace(
  /const audioUrl = \`\/audio\/voice\/C\$\{chapterOrder\}\.\$\{index \+ 1\}\.mp3\?t=\d+\`;/g,
  'const audioUrl = `/audio/voice/C${chapterOrder}.${index + 1}.mp3?t=' + ts + '`;'
);
contentCode = contentCode.replace(
  /src="\/sprite\/Yuiki\.png\?t=\d+"/g,
  'src="/sprite/Yuiki.png?t=' + ts + '"'
);
fs.writeFileSync('src/components/ChapterContent.tsx', contentCode);

