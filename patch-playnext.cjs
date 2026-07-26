const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

const oldPlayNext = `  const playNext = (index: number) => {
    if (index >= paragraphs.length) {
      stopAudio();
      return;
    }
    
    setPlayingIndex(index);
    currentPlaybackIndex.current = index;
    
    if (chapterOrder !== undefined) {
      const audioUrl = \`/audio/voice/C\${chapterOrder}.\${index + 1}.mp3\`;
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      audio.onended = () => {
        if (currentPlaybackIndex.current === index) {
          playNext(index + 1);
        }
      };
      
      audio.onerror = () => {
        if (currentPlaybackIndex.current === index) {
          playTTS(index);
        }
      };
      
      audio.play().catch(e => {
        if (currentPlaybackIndex.current === index) {
          console.warn("Audio play failed, falling back to TTS", e);
          playTTS(index);
        }
      });
    } else {
      playTTS(index);
    }
  };`;

const newPlayNext = `  const playNext = async (index: number) => {
    if (index >= paragraphs.length) {
      stopAudio();
      return;
    }
    
    setPlayingIndex(index);
    currentPlaybackIndex.current = index;
    
    if (chapterOrder !== undefined) {
      const audioUrl = \`/audio/voice/C\${chapterOrder}.\${index + 1}.mp3\`;
      try {
        const response = await fetch(audioUrl, { method: 'HEAD' });
        const contentType = response.headers.get('content-type');
        if (response.ok && contentType && (contentType.includes('audio') || contentType.includes('mpeg') || contentType.includes('octet-stream'))) {
          const audio = new Audio(audioUrl);
          audioRef.current = audio;
          
          audio.onended = () => {
            if (currentPlaybackIndex.current === index) {
              playNext(index + 1);
            }
          };
          
          audio.onerror = () => {
            if (currentPlaybackIndex.current === index) {
              playTTS(index);
            }
          };
          
          audio.play().catch(e => {
            if (currentPlaybackIndex.current === index) {
              console.warn("Audio play failed, falling back to TTS", e);
              playTTS(index);
            }
          });
          return;
        }
      } catch (err) {
        console.warn("Fetch audio failed", err);
      }
    }
    
    if (currentPlaybackIndex.current === index) {
      playTTS(index);
    }
  };`;

code = code.replace(oldPlayNext, newPlayNext);
fs.writeFileSync('src/components/ChapterContent.tsx', code);
