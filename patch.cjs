const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

const fullscreenEffect = `
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      if (containerRef.current?.requestFullscreen) {
        containerRef.current.requestFullscreen().catch(err => {
          console.error(\`Error attempting to enable fullscreen: \${err.message}\`);
        });
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
  };
`;

code = code.replace("  const toggleBookmark = async () => {", fullscreenEffect + "\n  const toggleBookmark = async () => {");
fs.writeFileSync('src/components/ChapterView.tsx', code);
