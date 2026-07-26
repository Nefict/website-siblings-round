const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterContent.tsx', 'utf8');

const newCode = `import React, { useEffect, useState, useMemo } from 'react';
import Mark from 'mark.js';
import { Highlight } from '../types';
import { PlayCircle, PauseCircle, Square, Volume2 } from 'lucide-react';

interface ChapterContentProps {
  content: string;
  highlights: Highlight[];
  showHighlights: boolean;
  onPointerUp: () => void;
  contentRef: React.RefObject<HTMLDivElement>;
}

const ChapterContent = React.memo(({ content, highlights, showHighlights, onPointerUp, contentRef }: ChapterContentProps) => {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const synth = window.speechSynthesis;
  
  const paragraphs = useMemo(() => {
    return content.split(/\\n\\n+/).filter(p => p.trim() !== '');
  }, [content]);

  // Apply visual highlights using mark.js
  useEffect(() => {
    if (!contentRef.current) return;
    
    const instance = new Mark(contentRef.current);
    
    if (!showHighlights || highlights.length === 0) {
      instance.unmark();
      return;
    }
    
    instance.unmark({
      done: () => {
        highlights.forEach(h => {
          let colorClass = 'bg-yellow-200 dark:bg-yellow-900/50 text-yellow-900 dark:text-yellow-100';
          if (h.color === 'red') colorClass = 'bg-red-200 dark:bg-red-900/50 text-red-900 dark:text-red-100';
          if (h.color === 'green') colorClass = 'bg-green-200 dark:bg-green-900/50 text-green-900 dark:text-green-100';
          if (h.color === 'blue') colorClass = 'bg-blue-200 dark:bg-blue-900/50 text-blue-900 dark:text-blue-100';
          if (h.color === 'purple') colorClass = 'bg-purple-200 dark:bg-purple-900/50 text-purple-900 dark:text-purple-100';
          
          instance.mark(h.text, {
            className: \`rounded px-0.5 \${colorClass}\`,
            separateWordSearch: false,
            diacritics: false,
            accuracy: 'partially'
          });
        });
      }
    });
    
    return () => instance.unmark();
  }, [highlights, showHighlights, content]);

  // TTS Audio System
  const playFromIndex = (startIndex: number) => {
    synth.cancel();
    setPlayingIndex(startIndex);
    setIsPaused(false);

    let currentIndex = startIndex;

    const speakNext = () => {
      if (currentIndex >= paragraphs.length) {
        setPlayingIndex(null);
        return;
      }
      
      const utterance = new SpeechSynthesisUtterance(paragraphs[currentIndex]);
      utterance.lang = 'id-ID'; // Indonesian
      
      utterance.onend = () => {
        currentIndex++;
        if (currentIndex < paragraphs.length) {
          setPlayingIndex(currentIndex);
          speakNext();
        } else {
          setPlayingIndex(null);
        }
      };
      
      utterance.onerror = (e) => {
        console.error("Speech error", e);
        if (synth.speaking || synth.pending) return; // Ignore cancel events
        currentIndex++;
        if (currentIndex < paragraphs.length) {
          setPlayingIndex(currentIndex);
          speakNext();
        } else {
          setPlayingIndex(null);
        }
      };
      
      synth.speak(utterance);
    };

    speakNext();
  };

  const stopAudio = () => {
    synth.cancel();
    setPlayingIndex(null);
    setIsPaused(false);
  };

  const togglePause = () => {
    if (synth.paused) {
      synth.resume();
      setIsPaused(false);
    } else {
      synth.pause();
      setIsPaused(true);
    }
  };

  // Stop audio on unmount
  useEffect(() => {
    return () => {
      synth.cancel();
    };
  }, [synth]);

  return (
    <div className="relative">
      {/* Floating Audio Controller */}
      {playingIndex !== null && (
        <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-50 bg-white dark:bg-gray-800 shadow-2xl rounded-full border border-gray-200 dark:border-gray-700 px-6 py-3 flex items-center gap-4 fade-in slide-in-from-bottom-4 animate-in duration-300">
          <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
             <Volume2 className={\`w-5 h-5 \${!isPaused ? 'animate-pulse' : ''}\`} />
             <span className="text-sm font-medium whitespace-nowrap">Membaca Paragraf {playingIndex + 1} / {paragraphs.length}</span>
          </div>
          <div className="w-px h-6 bg-gray-200 dark:bg-gray-700 mx-2"></div>
          <button onClick={togglePause} className="text-gray-600 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
             {isPaused ? <PlayCircle className="w-6 h-6" /> : <PauseCircle className="w-6 h-6" />}
          </button>
          <button onClick={stopAudio} className="text-gray-600 dark:text-gray-300 hover:text-red-500 dark:hover:text-red-400 transition-colors">
             <Square className="w-5 h-5 fill-current" />
          </button>
        </div>
      )}

      <div 
        ref={contentRef}
        onMouseUp={onPointerUp}
        onTouchEnd={onPointerUp}
        className="prose prose-lg dark:prose-invert max-w-none font-serif leading-relaxed text-gray-800 dark:text-gray-200 chapter-content selection:bg-indigo-200 dark:selection:bg-indigo-900/50"
      >
        {paragraphs.map((p, idx) => (
          <div 
            key={idx} 
            className={\`relative group transition-colors duration-300 \${playingIndex === idx ? 'bg-indigo-50 dark:bg-indigo-900/30 rounded-xl p-4 -mx-4 shadow-sm border border-indigo-100 dark:border-indigo-800/50' : 'mb-6'}\`}
          >
            {/* Play Button - appears on hover */}
            <div className="absolute -left-12 sm:-left-16 top-1 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10">
              <button 
                onClick={() => playingIndex === idx ? stopAudio() : playFromIndex(idx)}
                className={\`p-2.5 rounded-full shadow-sm border transition-all duration-200 hover:scale-105 \${playingIndex === idx ? 'bg-indigo-100 dark:bg-indigo-800 border-indigo-200 dark:border-indigo-700 text-indigo-600 dark:text-indigo-300' : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-400 hover:text-indigo-500 hover:border-indigo-300'}\`}
                title={playingIndex === idx ? "Hentikan suara" : "Mainkan suara dari paragraf ini"}
              >
                 {playingIndex === idx ? <Square className="w-4 h-4 fill-current" /> : <PlayCircle className="w-4 h-4" />}
              </button>
            </div>
            <p className="whitespace-pre-wrap m-0">{p}</p>
          </div>
        ))}
      </div>
    </div>
  );
}, (prev, next) => {
  return prev.content === next.content && 
         prev.showHighlights === next.showHighlights && 
         JSON.stringify(prev.highlights) === JSON.stringify(next.highlights);
});

export default ChapterContent;`;

fs.writeFileSync('src/components/ChapterContent.tsx', newCode);
