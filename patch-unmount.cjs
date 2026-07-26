const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

code = code.replace(
  /\/\/ Stop audio on unmount[\s\S]*?\}, \[synth\]\);/,
  `// Stop audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.removeAttribute('src');
      }
      window.speechSynthesis.cancel();
    };
  }, []);`
);

fs.writeFileSync('src/components/ChapterContent.tsx', code);
