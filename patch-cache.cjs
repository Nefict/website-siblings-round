const fs = require('fs');

let homeCode = fs.readFileSync('src/components/Home.tsx', 'utf8');
homeCode = homeCode.replace(
  /src="\/image\/siblings_round_menu\.png.*?"/,
  'src="/image/siblings_round_menu.png?t=' + Date.now() + '"'
);
fs.writeFileSync('src/components/Home.tsx', homeCode);

let contentCode = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');
contentCode = contentCode.replace(
  /const audioUrl = \`\/audio\/voice\/C\$\{chapterOrder\}\.\$\{index \+ 1\}\.mp3.*?\`;/,
  'const audioUrl = `/audio/voice/C${chapterOrder}.${index + 1}.mp3?t=' + Date.now() + '`;'
);
contentCode = contentCode.replace(
  /src="\/sprite\/Yuiki\.png.*?"/,
  'src="/sprite/Yuiki.png?t=' + Date.now() + '"'
);
fs.writeFileSync('src/components/ChapterContent.tsx', contentCode);

