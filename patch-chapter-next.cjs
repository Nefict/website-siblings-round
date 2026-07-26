const fs = require('fs');
let code = fs.readFileSync('src/components/ChapterView.tsx', 'utf8');

const nextChapterLogic = `        if (docSnap.exists()) {
          const chapterData = { id: docSnap.id, ...docSnap.data() } as Chapter;
          setChapter(chapterData);
          
          const chaptersRef = collection(db, 'chapters');
          const q = query(
            chaptersRef,
            where('status', '==', 'published'),
            where('order', '>', chapterData.order),
            orderBy('order', 'asc'),
            limit(1)
          );
          const nextChapterSnap = await getDocs(q);
          if (!nextChapterSnap.empty) {
            setNextChapter({ id: nextChapterSnap.docs[0].id, ...nextChapterSnap.docs[0].data() } as Chapter);
          } else {
            setNextChapter(null);
          }
        }`;

code = code.replace(
  /        if \(docSnap\.exists\(\)\) {[\s\S]*?        }/,
  nextChapterLogic
);

fs.writeFileSync('src/components/ChapterView.tsx', code);
