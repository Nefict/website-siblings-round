const fs = require('fs');
let code = fs.readFileSync('src/components/Home.tsx', 'utf8');
code = code.replace(
  /src="\/image\/siblings_round_menu\.png"/,
  'src="/image/siblings_round_menu.png?v=1"'
);
fs.writeFileSync('src/components/Home.tsx', code);
