const fs = require('fs');
let code = fs.readFileSync('firestore.rules', 'utf8');

const newRule = `    function isValidBookmark(data) {
      return data.keys().hasAll(['chapterId', 'userId', 'createdAt'])
        && data.keys().size() == 3
        && data.chapterId is string && data.chapterId.size() <= 128
        && data.userId is string && data.userId.size() <= 128
        && data.createdAt is number;
    }

    function isValidReadChapter(data) {
      return data.keys().hasAll(['chapterId', 'userId', 'readAt'])
        && data.keys().size() == 3
        && data.chapterId is string && data.chapterId.size() <= 128
        && data.userId is string && data.userId.size() <= 128
        && data.readAt is number;
    }

    match /users/{userId}/readChapters/{chapterId} {
      allow read: if isValidId(userId) && isOwner(userId);
      allow create, update: if isValidId(userId) && isOwner(userId)
                    && isValidReadChapter(incoming())
                    && incoming().userId == userId
                    && incoming().chapterId == chapterId
                    && exists(/databases/$(database)/documents/chapters/$(incoming().chapterId));
      allow delete: if isValidId(userId) && isValidId(chapterId) && isOwner(userId);
    }`;

code = code.replace(
  /    function isValidBookmark\(data\) {[\s\S]*?    function isValidBookmark\(data\) {/,
  '    function isValidBookmark(data) {' // remove accidental double if any? Wait, I will just replace the exact block.
);

fs.writeFileSync('firestore.rules', code);
