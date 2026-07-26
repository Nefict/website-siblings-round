const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

code = code.replace(
  /interface ChapterContentProps \{[\s\S]*?\}/,
  `interface ChapterContentProps {
  content: string;
  highlights: Highlight[];
  showHighlights: boolean;
  onPointerUp: () => void;
  contentRef: React.RefObject<HTMLDivElement>;
  chapterOrder?: number;
}`
);

code = code.replace(
  /const ChapterContent = React.memo\(\(\{ content, highlights, showHighlights, onPointerUp, contentRef \}: ChapterContentProps\) => \{/,
  `const ChapterContent = React.memo(({ content, highlights, showHighlights, onPointerUp, contentRef, chapterOrder }: ChapterContentProps) => {`
);

const oldAudioSystem = /\/\/ TTS Audio System[\s\S]*?\/\/ Stop audio on unmount/;

const newAudioSystem = `// Hybrid Audio System (MP3 + TTS Fallback)
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const currentPlaybackIndex = React.useRef<number | null>(null);

  const playFromIndex = (startIndex: number) => {
    stopAudio();
    setIsPaused(false);
    playNext(startIndex);
  };

  const playNext = (index: number) => {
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
  };

  const playTTS = (index: number) => {
    const plainText = paragraphs[index].replace(/<[^>]*>?/gm, '');
    const utterance = new SpeechSynthesisUtterance(plainText);
    utterance.lang = 'id-ID'; // Indonesian
    
    utterance.onend = () => {
      if (currentPlaybackIndex.current === index) {
        playNext(index + 1);
      }
    };
    
    utterance.onerror = (e) => {
      if (currentPlaybackIndex.current !== index) return; // Ignore intentionally cancelled
      console.error("Speech error", e);
      // Skip to next if there's an error
      playNext(index + 1);
    };
    
    synth.speak(utterance);
  };

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.removeAttribute('src');
      audioRef.current.load();
      audioRef.current = null;
    }
    currentPlaybackIndex.current = null;
    synth.cancel();
    setPlayingIndex(null);
    setIsPaused(false);
  };

  const togglePause = () => {
    if (isPaused) {
      if (audioRef.current) {
        audioRef.current.play();
      } else {
        synth.resume();
      }
      setIsPaused(false);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      } else {
        synth.pause();
      }
      setIsPaused(true);
    }
  };

  // Stop audio on unmount`;

code = code.replace(oldAudioSystem, newAudioSystem);

code = code.replace(
  /return prev.content === next.content &&[\s\S]*?JSON.stringify\(prev.highlights\) === JSON.stringify\(next.highlights\);/,
  `return prev.content === next.content && 
         prev.showHighlights === next.showHighlights && 
         prev.chapterOrder === next.chapterOrder &&
         JSON.stringify(prev.highlights) === JSON.stringify(next.highlights);`
);

fs.writeFileSync('src/components/ChapterContent.tsx', code);
